import { useState } from 'react';
import type { ScientificGraphStimulus } from '../types/quiz';

interface ScientificGraphProps {
  graph: ScientificGraphStimulus;
}

export function ScientificGraph({ graph }: ScientificGraphProps) {
  const [inspectGamma, setInspectGamma] = useState<number>(80);

  const svgWidth = 640;
  const svgHeight = 385;
  const margin = { top: 30, right: 32, bottom: 58, left: 66 };
  const plotW = svgWidth - margin.left - margin.right;
  const plotH = svgHeight - margin.top - margin.bottom;

  const mapX = (val: number) => margin.left + (val / graph.xMax) * plotW;
  const mapY = (val: number) => margin.top + plotH - (val / graph.yMax) * plotH;

  const xTicks = [0, 20, 40, 60, 80, 100];
  const yTicks = [0, 120, 200, 300, 360, 400, 500];

  const binghamVal = 120 + 3.0 * inspectGamma;
  const newtonVal = 4.5 * inspectGamma;

  return (
    <figure className="mt-5 rounded-xl border border-cyan-500/20 bg-[#070f21] p-4 sm:p-5">
      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h4 className="font-display text-sm font-semibold text-slate-100 sm:text-base">
            {graph.title}
          </h4>
          <p className="text-xs text-slate-400">{graph.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
          {graph.series.map((s) => (
            <span key={s.id} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span
                className="inline-block h-0.5 w-4 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
          ))}
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-auto w-full min-w-[320px] select-none"
          role="img"
          aria-label={`${graph.title}. ${graph.caption}`}
        >
          <defs>
            <linearGradient id="bgPlotGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(34,211,238,0.05)" />
              <stop offset="100%" stopColor="rgba(15,23,42,0)" />
            </linearGradient>
          </defs>

          <rect
            x={margin.left}
            y={margin.top}
            width={plotW}
            height={plotH}
            fill="url(#bgPlotGrad)"
          />

          {/* Horizontal Grid Lines */}
          {yTicks.map((tick) => {
            const isSpecial = tick === 120 || tick === 360;
            return (
              <g key={`y-${tick}`}>
                <line
                  x1={margin.left}
                  y1={mapY(tick)}
                  x2={svgWidth - margin.right}
                  y2={mapY(tick)}
                  stroke={
                    isSpecial ? 'rgba(56, 189, 248, 0.25)' : 'rgba(148, 163, 184, 0.12)'
                  }
                  strokeDasharray={isSpecial ? '5 4' : '2 4'}
                  strokeWidth={isSpecial ? 1.1 : 0.8}
                />
                <text
                  x={margin.left - 10}
                  y={mapY(tick) + 4}
                  textAnchor="end"
                  className="font-mono text-[11px] tabular-nums"
                  fill={tick === 120 ? '#22d3ee' : tick === 360 ? '#e2e8f0' : '#94a3b8'}
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Vertical Grid Lines */}
          {xTicks.map((tick) => {
            const isIntersection = tick === 80;
            return (
              <g key={`x-${tick}`}>
                <line
                  x1={mapX(tick)}
                  y1={margin.top}
                  x2={mapX(tick)}
                  y2={margin.top + plotH}
                  stroke={
                    isIntersection
                      ? 'rgba(245, 185, 66, 0.35)'
                      : 'rgba(148, 163, 184, 0.12)'
                  }
                  strokeDasharray={isIntersection ? '5 4' : '2 4'}
                  strokeWidth={isIntersection ? 1.1 : 0.8}
                />
                <text
                  x={mapX(tick)}
                  y={margin.top + plotH + 20}
                  textAnchor="middle"
                  className="font-mono text-[11px] tabular-nums"
                  fill={isIntersection ? '#f5b942' : '#94a3b8'}
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={margin.left}
            y1={margin.top}
            x2={margin.left}
            y2={margin.top + plotH}
            stroke="#94a3b8"
            strokeWidth={1.5}
          />
          <line
            x1={margin.left}
            y1={margin.top + plotH}
            x2={svgWidth - margin.right}
            y2={margin.top + plotH}
            stroke="#94a3b8"
            strokeWidth={1.5}
          />

          {/* Rigid Bingham vertical segment before yielding (0 to tau_y) */}
          <line
            x1={mapX(0)}
            y1={mapY(0)}
            x2={mapX(0)}
            y2={mapY(graph.yieldMarkerValue)}
            stroke="#22d3ee"
            strokeWidth={3.2}
          />

          {/* Series Lines */}
          {graph.series.map((s) => {
            const y0 = s.yieldStress ?? 0;
            const yEnd = y0 + s.slope * graph.xMax;
            return (
              <g key={s.id}>
                <line
                  x1={mapX(0)}
                  y1={mapY(y0)}
                  x2={mapX(graph.xMax)}
                  y2={mapY(yEnd)}
                  stroke={s.color}
                  strokeWidth={2.8}
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* Direct Curve Labels placed cleanly away from curves */}
          <g>
            <rect
              x={mapX(5)}
              y={mapY(316)}
              width={208}
              height={22}
              rx={5}
              fill="rgba(7, 15, 33, 0.9)"
              stroke="rgba(34, 211, 238, 0.35)"
              strokeWidth={1}
            />
            <text
              x={mapX(7)}
              y={mapY(316) + 15}
              fill="#67e8f9"
              className="text-[11px] font-semibold"
            >
              Mortar Cetak-3D (τ = 120 + 3,0γ̇)
            </text>
          </g>

          <g>
            <rect
              x={mapX(46)}
              y={mapY(146)}
              width={136}
              height={22}
              rx={5}
              fill="rgba(7, 15, 33, 0.9)"
              stroke="rgba(245, 185, 66, 0.35)"
              strokeWidth={1}
            />
            <text
              x={mapX(48)}
              y={mapY(146) + 15}
              fill="#fde68a"
              className="text-[11px] font-semibold"
            >
              Newtonian (τ = 4,5γ̇)
            </text>
          </g>

          {/* Yield Stress Marker */}
          <circle
            cx={mapX(0)}
            cy={mapY(120)}
            r={5}
            fill="#070f21"
            stroke="#22d3ee"
            strokeWidth={2.4}
          />
          <g>
            <rect
              x={mapX(2.5)}
              y={mapY(188)}
              width={88}
              height={19}
              rx={4}
              fill="rgba(7, 15, 33, 0.92)"
              stroke="rgba(34, 211, 238, 0.3)"
              strokeWidth={0.9}
            />
            <text
              x={mapX(3.8)}
              y={mapY(188) + 13}
              fill="#67e8f9"
              className="font-mono text-[10px] font-semibold"
            >
              τ_y = 120 Pa
            </text>
          </g>

          {/* Intersection Point Marker */}
          <circle
            cx={mapX(80)}
            cy={mapY(360)}
            r={5.5}
            fill="#f5b942"
            stroke="#070f21"
            strokeWidth={2}
          />
          <text
            x={mapX(77)}
            y={mapY(360) - 14}
            textAnchor="end"
            fill="#fde68a"
            className="font-mono text-[10.5px] font-semibold"
          >
            Titik potong (80; 360)
          </text>

          {/* Interactive Probe Line */}
          <line
            x1={mapX(inspectGamma)}
            y1={margin.top}
            x2={mapX(inspectGamma)}
            y2={margin.top + plotH}
            stroke="rgba(167, 139, 250, 0.55)"
            strokeWidth={1.2}
            strokeDasharray="3 3"
          />
          <circle
            cx={mapX(inspectGamma)}
            cy={mapY(binghamVal)}
            r={4.2}
            fill="#22d3ee"
            stroke="#070f21"
            strokeWidth={1.5}
          />
          <circle
            cx={mapX(inspectGamma)}
            cy={mapY(newtonVal)}
            r={4.2}
            fill="#f5b942"
            stroke="#070f21"
            strokeWidth={1.5}
          />

          {/* Axis Titles */}
          <text
            x={margin.left + plotW / 2}
            y={svgHeight - 14}
            textAnchor="middle"
            fill="#cbd5e1"
            className="text-[12px] font-medium"
          >
            {graph.xLabel}
          </text>
          <text
            x={18}
            y={margin.top + plotH / 2}
            textAnchor="middle"
            fill="#cbd5e1"
            transform={`rotate(-90 18 ${margin.top + plotH / 2})`}
            className="text-[12px] font-medium"
          >
            {graph.yLabel}
          </text>
        </svg>
      </div>

      {/* Interactive coordinate explorer slider */}
      <div className="mt-4 flex flex-col gap-3 rounded-lg border border-slate-800/80 bg-[#0b152d] p-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex flex-1 flex-col gap-1 text-xs text-slate-300 sm:max-w-[260px]">
          <span className="flex items-center justify-between font-medium">
            <span>Eksplorasi titik grafik (γ̇)</span>
            <span className="font-mono text-violet-300 tabular-nums">{inspectGamma} s⁻¹</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={inspectGamma}
            onChange={(e) => setInspectGamma(Number(e.target.value))}
            aria-label="Eksplorasi laju regangan geser pada grafik"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-cyan-400"
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs tabular-nums">
          <span className="text-cyan-300">
            Bingham τ = <strong>{binghamVal.toFixed(0)} Pa</strong>
          </span>
          <span className="text-amber-300">
            Newtonian τ = <strong>{newtonVal.toFixed(0)} Pa</strong>
          </span>
        </div>
      </div>

      <figcaption className="mt-3 space-y-1 text-xs leading-relaxed text-slate-400">
        <p className="font-mono text-[11px] text-slate-300">{graph.equationNote}</p>
        <p>{graph.caption}</p>
      </figcaption>
    </figure>
  );
}
