import React, { useState } from 'react';
import { PAYMENT_STAGES } from '../../data/mockData';
import { PaymentFunnelStage } from '../../types';

interface PaymentsFunnelChartProps {
  ariaLabel?: string;
  compact?: boolean;
  domain?: [number, number];
  formatTooltip?: (stage: PaymentFunnelStage) => React.ReactNode;
  onSelectStage?: (stage: PaymentFunnelStage) => void;
  selectedStageId?: string;
  stages?: PaymentFunnelStage[];
  yTicks?: { label: string; val: number }[];
}

const DEFAULT_Y_TICKS = [
  { label: '70k', val: 70 },
  { label: '60k', val: 60 },
  { label: '50k', val: 50 },
  { label: '40k', val: 40 },
  { label: '30k', val: 30 },
];

export const PaymentsFunnelChart: React.FC<PaymentsFunnelChartProps> = ({
  ariaLabel = 'Payment funnel',
  compact = false,
  domain = [25, 75],
  formatTooltip,
  onSelectStage,
  selectedStageId = 'successful',
  stages = PAYMENT_STAGES,
  yTicks = DEFAULT_Y_TICKS,
}) => {
  const [hoveredStageId, setHoveredStageId] = useState<string | null>(null);

  const activeId = hoveredStageId || selectedStageId;
  const activeStage = stages.find((stage) => stage.id === activeId) ?? stages[0];

  // Chart coordinates
  const width = 880;
  const height = compact ? 132 : 230;
  const paddingLeft = compact ? 34 : 45;
  const paddingRight = compact ? 10 : 15;
  const paddingTop = compact ? 8 : 12;
  const paddingBottom = compact ? 8 : 12;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const [minY, maxY] = domain;
  const getY = (val: number) => {
    const norm = (val - minY) / (maxY - minY);
    return paddingTop + chartHeight * (1 - norm);
  };

  const colWidth = chartWidth / stages.length;

  if (stages.length === 0) return null;

  return (
    <div
      aria-label={ariaLabel}
      className="w-full relative select-none"
      id={ariaLabel === 'Payment funnel' ? 'payments-funnel-container' : undefined}
      role="group"
    >
      {/* Top stage metrics row */}
      <div
        className={`grid relative z-10 justify-items-start ${compact ? 'gap-1 pb-1.5 pl-8 pr-2 pt-0' : 'gap-2 pb-2 pl-11 pr-3 pt-0.5'}`}
        style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(0, 1fr))` }}
      >
        {stages.map((stage) => {
          const isSelected = stage.id === activeId;

          return (
            <div
              key={stage.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectStage?.(stage)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectStage?.(stage);
                }
              }}
              onMouseEnter={() => setHoveredStageId(stage.id)}
              onMouseLeave={() => setHoveredStageId(null)}
              aria-pressed={stage.id === selectedStageId}
              className="cursor-pointer transition-all duration-150 group w-full flex flex-col items-start text-left relative"
            >
              <div className={`${compact ? 'text-[10px]' : 'text-[12.5px]'} font-normal leading-tight truncate w-full text-left ${
                isSelected ? 'text-[#111111] font-medium' : 'text-[#737373]'
              }`}>
                {stage.label}
              </div>
              <div className={`${compact ? 'text-[17px]' : 'text-[23px] sm:text-[25px]'} tracking-[-0.035em] leading-tight mt-0.5 text-left ${
                isSelected ? 'font-[600] text-[#111111]' : 'font-[500] text-[#222222]'
              }`}>
                {stage.displayValue}
              </div>

              {/* 3D Capsule Step Pill Cap underneath metric */}
              <div className={`${compact ? 'mt-1' : 'mt-1.5'} flex items-center justify-start`}>
                {isSelected ? (
                  <div className={`${compact ? 'w-6' : 'w-8'} h-[5px] rounded-full bg-[var(--brand)] shadow-[0_0_8px_color-mix(in_srgb,var(--brand)_60%,transparent)]`} />
                ) : (
                  <div className={`${compact ? 'w-6' : 'w-8'} h-[5px] rounded-full bg-white border border-[var(--brand)]/40 shadow-2xs group-hover:border-[var(--brand)]/80 transition-colors`} />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* SVG 3D Stepped Funnel Visualization */}
      <div className="w-full overflow-hidden relative mt-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`${compact ? 'h-[147px]' : 'h-auto'} w-full overflow-visible block`}
          preserveAspectRatio="none"
        >
          <defs>
            {/* Diagonal striped SVG pattern for 3D front faces */}
            <pattern
              id="funnel-diagonal-stripes-3d"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="9" height="9" fill="var(--brand)" fillOpacity="0.92" />
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="9"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeOpacity="0.95"
              />
            </pattern>

            {/* Vertical Atmospheric Fade for striped blocks */}
            <linearGradient id="striped-fade-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
            </linearGradient>

            <mask id="striped-3d-mask">
              <rect
                x="0"
                y="0"
                width={width}
                height={height}
                fill="url(#striped-fade-gradient)"
              />
            </mask>

            {/* Solid Royal Blue Gradient for Successful Payments 3D block */}
            <linearGradient id="solid-blue-front" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="1" />
              <stop offset="45%" stopColor="var(--brand-strong)" stopOpacity="0.98" />
              <stop offset="100%" stopColor="var(--brand-lively)" stopOpacity="0.75" />
            </linearGradient>

            {/* 3D Right Side Extruded Wall Gradients */}
            <linearGradient id="side-wall-striped" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-mid)" stopOpacity="0.7" />
              <stop offset="60%" stopColor="var(--brand-soft)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--brand-pale)" stopOpacity="0.15" />
            </linearGradient>

            <linearGradient id="side-wall-solid" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.9" />
              <stop offset="60%" stopColor="var(--brand-ink)" stopOpacity="0.75" />
              <stop offset="100%" stopColor="var(--brand-deep)" stopOpacity="0.5" />
            </linearGradient>

            {/* Top Bevel Highlight for 3D Steps */}
            <linearGradient id="top-bevel-highlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-mid)" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--brand-bright)" stopOpacity="0.95" />
            </linearGradient>

            {/* Soft Ambient Glow Filter */}
            <filter id="glow-3d-highlight" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            {/* Atmospheric floor haze */}
            <linearGradient id="floor-haze" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E0EDFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#D8E8FF" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Faint Vertical Stage Dividing Lines extending full height */}
          {stages.map((_, idx) => {
            if (idx === 0) return null;
            const xDivider = paddingLeft + idx * colWidth;
            return (
              <line
                key={`divider-${idx}`}
                x1={xDivider}
                y1={0}
                x2={xDivider}
                y2={height}
                stroke="#EEEEED"
                strokeWidth="1"
              />
            );
          })}

          {/* Y-Axis Horizontal Grid Lines and Labels */}
          {yTicks.map((tick) => {
            const y = getY(tick.val);
            return (
              <g key={tick.label}>
                <text
                  x={paddingLeft - 10}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-[#8E8E93] text-[11px] font-normal select-none"
                >
                  {tick.label}
                </text>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#EEEEED"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              </g>
            );
          })}

          {/* 3D Stepped Blocks Rendering */}
          {stages.map((stage, idx) => {
            const isSolid = stage.id === activeId;
            const x0 = paddingLeft + idx * colWidth + 4;
            const stepWidth = colWidth * 0.72; // plateau width
            const x1 = x0 + stepWidth;
            const nextX0 = paddingLeft + (idx + 1) * colWidth + 4;

            const yTop = getY(stage.yValue);
            const yBottom = height + 10;

            const nextStage = stages[idx + 1];
            const nextYTop = nextStage ? getY(nextStage.yValue) : yTop + 20;

            // Front face plateau polygon
            const frontPathD = `
              M ${x0} ${yTop}
              L ${x1} ${yTop}
              L ${x1} ${yBottom}
              L ${x0} ${yBottom}
              Z
            `;

            // 3D Angled Side Facet / Transition Slope Polygon
            const sideFacetPathD = `
              M ${x1} ${yTop}
              L ${nextX0 - 4} ${nextYTop}
              L ${nextX0 - 4} ${yBottom}
              L ${x1} ${yBottom}
              Z
            `;

            return (
              <g
                key={stage.id}
                className="cursor-pointer transition-all duration-200"
                onClick={() => onSelectStage && onSelectStage(stage)}
                onMouseEnter={() => setHoveredStageId(stage.id)}
                onMouseLeave={() => setHoveredStageId(null)}
              >
                {isSolid ? (
                  // Solid Royal Blue 3D Highlight Block
                  <g filter="url(#glow-3d-highlight)">
                    {/* Front Face: Solid Royal Blue */}
                    <path
                      d={frontPathD}
                      fill="url(#solid-blue-front)"
                      className="transition-all duration-150"
                    />

                    {/* 3D Extruded Sloped Side Facet */}
                    <path
                      d={sideFacetPathD}
                      fill="url(#side-wall-solid)"
                    />

                    {/* Top Plateau 3D Bevel Cap Stroke */}
                    <path
                      d={`M ${x0} ${yTop} L ${x1} ${yTop}`}
                      stroke="url(#top-bevel-highlight)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />

                    {/* Sloped Edge Highlight */}
                    <path
                      d={`M ${x1} ${yTop} L ${nextX0 - 4} ${nextYTop}`}
                      stroke="var(--brand-bright)"
                      strokeWidth="2.5"
                      strokeOpacity="0.85"
                    />

                    {/* Corner 3D vertical edge */}
                    <line
                      x1={x1}
                      y1={yTop}
                      x2={x1}
                      y2={yBottom}
                      stroke="var(--brand-deep)"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                    />
                  </g>
                ) : (
                  // Diagonal Striped 3D Block
                  <g>
                    {/* Front Face: Diagonal Striped with vertical fade mask */}
                    <path
                      d={frontPathD}
                      fill="url(#funnel-diagonal-stripes-3d)"
                      mask="url(#striped-3d-mask)"
                      opacity={0.92}
                    />

                    {/* 3D Extruded Sloped Side Facet */}
                    <path
                      d={sideFacetPathD}
                      fill="url(#side-wall-striped)"
                      mask="url(#striped-3d-mask)"
                    />

                    {/* Top Plateau Crisp Blue Stroke */}
                    <path
                      d={`M ${x0} ${yTop} L ${x1} ${yTop}`}
                      stroke="var(--brand)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Sloped Edge Connecting Stroke */}
                    <path
                      d={`M ${x1} ${yTop} L ${nextX0 - 4} ${nextYTop}`}
                      stroke="var(--brand-lively)"
                      strokeWidth="1.8"
                      strokeOpacity="0.75"
                    />

                    {/* 3D Corner Crease Line */}
                    <line
                      x1={x1}
                      y1={yTop}
                      x2={x1}
                      y2={yBottom}
                      stroke="var(--brand-mid)"
                      strokeWidth="1"
                      strokeOpacity="0.4"
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Atmospheric Floor Light Gradient */}
          <rect
            x={paddingLeft}
            y={height - 35}
            width={chartWidth}
            height={35}
            fill="url(#floor-haze)"
            className="pointer-events-none"
          />
        </svg>

        {/* Stage tooltip */}
        {activeStage && (
          <div
            className="absolute z-30 pointer-events-none transition-all duration-150 ease-out"
            style={{
              left: `${((paddingLeft + (stages.findIndex((s) => s.id === activeStage.id) + 0.8) * colWidth) / width) * 100}%`,
              top: compact ? '58%' : '46%',
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className={`${compact ? 'px-2 py-1 text-[10.5px]' : 'px-3 py-1 text-[11.5px]'} bg-white/95 backdrop-blur-md rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.06)] border border-[var(--brand)]/35 flex items-center gap-1.5 whitespace-nowrap text-[#444444] animate-in fade-in zoom-in-95 duration-150`}>
              {formatTooltip ? (
                formatTooltip(activeStage)
              ) : (
                <>
                  <span className="font-semibold text-[#111111]">{activeStage.displayValue} transactions</span>
                  <span className="text-[#D0D0D0]">|</span>
                  <span>
                    Conversion: <strong className="font-semibold text-[#111111]">{activeStage.conversion}%</strong>
                  </span>
                  <span className="text-[#D0D0D0]">|</span>
                  <span>
                    Drop-off: <strong className="font-semibold text-[#111111]">{activeStage.dropOff}%</strong>
                  </span>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
