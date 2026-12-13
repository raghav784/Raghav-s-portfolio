import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import type { ProjectChartData } from '../data/portfolio';

interface ProjectChartProps {
  chart: ProjectChartData;
}

export function ProjectChart({ chart }: ProjectChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8">
      {/* Header + Sample Badge */}
      <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-[#F4F5F7] sm:text-lg">
            {chart.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#8B93A1]">
            {chart.subtitle}
          </p>
        </div>

        {chart.isSampleData ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#4F8EF7]/30 bg-[#4F8EF7]/10 px-3 py-1 font-mono text-[10px] tracking-wider text-[#7AA8F9] uppercase">
            <Info className="h-3 w-3" />
            {chart.dataBadgeText || 'Sample Placeholder Data'}
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
            {chart.dataBadgeText || 'Verified Metrics'}
          </span>
        )}
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#9DA3AE]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#4F8EF7]" />
          <span>{chart.primaryLegend}</span>
        </div>
        {chart.secondaryLegend && (
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#C5CBD6]/65" />
            <span>{chart.secondaryLegend}</span>
          </div>
        )}
      </div>

      {/* Chart Renderer */}
      <div className="mt-6">
        {chart.type === 'bar-comparison' && (
          <div className="space-y-5">
            {chart.points.map((point, idx) => {
              const isHovered = activeIndex === idx;
              return (
                <div
                  key={point.label}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`rounded-xl border p-4 transition-colors ${
                    isHovered
                      ? 'border-white/15 bg-white/[0.03]'
                      : 'border-white/[0.05] bg-[#0B0D12]/60'
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#E2E6ED]">
                      {point.label}
                    </span>
                    {point.annotation && (
                      <span className="font-mono text-[11px] text-[#8B93A1]">
                        {point.annotation}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.min(point.primary, 100)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.75, delay: idx * 0.1 }}
                          className="h-full rounded-full bg-[#4F8EF7]"
                        />
                      </div>
                      <span className="w-12 text-right font-mono text-xs text-[#F4F5F7] tabular-nums">
                        {point.primary}%
                      </span>
                    </div>

                    {typeof point.secondary === 'number' && (
                      <div className="flex items-center gap-3">
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(point.secondary, 100)}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75, delay: idx * 0.1 + 0.08 }}
                            className="h-full rounded-full bg-[#C5CBD6]/65"
                          />
                        </div>
                        <span className="w-12 text-right font-mono text-xs text-[#9DA3AE] tabular-nums">
                          {point.secondary}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {chart.type === 'line-trend' && (
          <LineTrendChart
            points={chart.points}
            activeIndex={activeIndex}
            onHover={setActiveIndex}
          />
        )}

        {chart.type === 'unit-waterfall' && (
          <div className="space-y-3">
            {chart.points.map((point, idx) => {
              const absVal = Math.abs(point.primary);
              const maxVal = Math.max(...chart.points.map((p) => Math.abs(p.primary)));
              const widthPct = Math.round((absVal / maxVal) * 100);
              const isNegative = point.primary < 0;
              const isFinal = idx === chart.points.length - 1;

              return (
                <div
                  key={point.label}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`grid items-center gap-3 rounded-xl border px-4 py-3 sm:grid-cols-12 ${
                    activeIndex === idx
                      ? 'border-white/15 bg-white/[0.03]'
                      : 'border-white/[0.05] bg-[#0B0D12]/60'
                  }`}
                >
                  <div className="sm:col-span-4">
                    <div className="text-sm font-medium text-[#E2E6ED]">
                      {point.label}
                    </div>
                    {point.annotation && (
                      <div className="text-[11px] text-[#6E7685]">
                        {point.annotation}
                      </div>
                    )}
                  </div>
                  <div className="sm:col-span-6">
                    <div className="h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.08 }}
                        className={`h-full rounded-full ${
                          isFinal
                            ? 'bg-[#4F8EF7]'
                            : isNegative
                              ? 'bg-[#6E7685]/75'
                              : 'bg-[#C5CBD6]'
                        }`}
                      />
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs tabular-nums sm:col-span-2">
                    <span
                      className={
                        isFinal
                          ? 'font-semibold text-[#7AA8F9]'
                          : isNegative
                            ? 'text-[#9DA3AE]'
                            : 'text-[#F4F5F7]'
                      }
                    >
                      {isNegative
                        ? `-₹${Math.abs(point.primary)}`
                        : `${point.primary > 0 && idx > 0 && !isFinal ? '+' : ''}₹${point.primary}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Disclaimer Footer */}
      {chart.isSampleData && (
        <p className="mt-5 border-t border-white/[0.06] pt-4 text-[11px] leading-relaxed text-[#6E7685]">
          Note: {chart.sampleDisclaimer}
        </p>
      )}
    </div>
  );
}

function LineTrendChart({
  points,
  activeIndex,
  onHover,
}: {
  points: ProjectChartData['points'];
  activeIndex: number | null;
  onHover: (idx: number | null) => void;
}) {
  const width = 620;
  const height = 220;
  const padX = 48;
  const padY = 28;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const allValues = points.flatMap((p) =>
    typeof p.secondary === 'number' ? [p.primary, p.secondary] : [p.primary]
  );
  const minVal = Math.max(0, Math.floor(Math.min(...allValues) - 4));
  const maxVal = Math.ceil(Math.max(...allValues) + 4);

  const getX = (idx: number) =>
    padX + (points.length === 1 ? plotW / 2 : (idx / (points.length - 1)) * plotW);
  const getY = (val: number) =>
    padY + plotH - ((val - minVal) / (maxVal - minVal || 1)) * plotH;

  const primaryPath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(p.primary)}`)
    .join(' ');

  const hasSecondary = points.every((p) => typeof p.secondary === 'number');
  const secondaryPath = hasSecondary
    ? points
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx)} ${getY(p.secondary!)}`)
        .join(' ')
    : '';

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[440px]"
          role="img"
          aria-label="Illustrative financial margin trend chart"
        >
          {/* Horizontal grid */}
          {[0, 0.25, 0.5, 0.75, 1].map((step) => {
            const y = padY + plotH * step;
            const val = Math.round(maxVal - (maxVal - minVal) * step);
            return (
              <g key={step}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 5"
                />
                <text
                  x={padX - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#6E7685"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          {/* Primary path */}
          <motion.path
            d={primaryPath}
            fill="none"
            stroke="#4F8EF7"
            strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />

          {/* Secondary path */}
          {hasSecondary && (
            <motion.path
              d={secondaryPath}
              fill="none"
              stroke="#C5CBD6"
              strokeOpacity="0.7"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            />
          )}

          {/* Nodes & Labels */}
          {points.map((p, idx) => {
            const x = getX(idx);
            const y1 = getY(p.primary);
            const y2 = typeof p.secondary === 'number' ? getY(p.secondary) : null;
            const active = activeIndex === idx;

            return (
              <g
                key={p.label}
                onMouseEnter={() => onHover(idx)}
                onMouseLeave={() => onHover(null)}
                className="cursor-pointer"
              >
                <line
                  x1={x}
                  y1={padY}
                  x2={x}
                  y2={height - padY}
                  stroke={active ? 'rgba(79,142,247,0.35)' : 'transparent'}
                />
                <circle
                  cx={x}
                  cy={y1}
                  r={active ? 5.5 : 4}
                  fill="#4F8EF7"
                  stroke="#08090C"
                  strokeWidth="2"
                />
                {y2 !== null && (
                  <circle
                    cx={x}
                    cy={y2}
                    r={active ? 5 : 3.5}
                    fill="#C5CBD6"
                    stroke="#08090C"
                    strokeWidth="2"
                  />
                )}
                <text
                  x={x}
                  y={height - 6}
                  textAnchor="middle"
                  fill={active ? '#F4F5F7' : '#8B93A1'}
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {p.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Period summary strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {points.map((p, idx) => (
          <div
            key={p.label}
            onMouseEnter={() => onHover(idx)}
            onMouseLeave={() => onHover(null)}
            className={`rounded-lg border px-3 py-2 text-xs transition-colors ${
              activeIndex === idx
                ? 'border-[#4F8EF7]/45 bg-[#4F8EF7]/10'
                : 'border-white/[0.06] bg-[#0B0D12]/60'
            }`}
          >
            <div className="font-mono text-[10px] text-[#8B93A1]">{p.label}</div>
            <div className="mt-1 font-mono text-xs text-[#F4F5F7] tabular-nums">
              GM {p.primary}%{typeof p.secondary === 'number' ? ` · OM ${p.secondary}%` : ''}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
