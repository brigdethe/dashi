import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export const InsightCard: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const directionRef = useRef(0);

  const insights = [
    {
      percentage: '10',
      headline: 'Stays still owe money, GH₵6,525 in all.',
      description:
        'Efua Nyarko in room 301 owes the most, GH₵945.',
    },
    {
      percentage: '4 left',
      headline: 'Malt is running low.',
      description:
        'It is below the reorder level of 5.',
    },
  ];

  const currentInsight = insights[activeSegment];

  useEffect(() => {
    if (isHovered) return;

    const rotation = window.setInterval(() => {
      setActiveSegment((current) => {
        directionRef.current = 1;
        return (current + 1) % insights.length;
      });
    }, 6500);

    return () => window.clearInterval(rotation);
  }, [insights.length, isHovered]);

  const goToSegment = (next: number) => {
    if (next === activeSegment) return;
    directionRef.current = next > activeSegment ? 1 : -1;
    setActiveSegment(next);
  };

  return (
    <div
      className="beacon-primary-card beacon-primary-card--transparent dashboard-insight-card group relative flex h-full min-h-0 w-full select-none flex-col justify-between overflow-hidden"
      id="card-insights"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Architectural Chevron & Sunset Atmosphere Backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 540 430"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Smooth Diagonal Atmosphere: Slate Blue to Warm Sunset Amber/Coral */}
            <linearGradient id="bg-atmosphere-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#163554" />
              <stop offset="32%" stopColor="#28537A" />
              <stop offset="65%" stopColor="#D65F2D" />
              <stop offset="100%" stopColor="#EB7845" />
            </linearGradient>

            {/* Radiant Top-Right Warm Sand Sunburst */}
            <radialGradient id="top-right-sunburst" cx="95%" cy="5%" r="85%">
              <stop offset="0%" stopColor="#FFC89E" stopOpacity="1" />
              <stop offset="35%" stopColor="#EB743C" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#B84214" stopOpacity="0" />
            </radialGradient>

            {/* Bottom-Right Golden Sand Ambient Glow */}
            <radialGradient id="sand-reflection-glow" cx="90%" cy="90%" r="75%">
              <stop offset="0%" stopColor="#FEE4CC" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#EAAB76" stopOpacity="0.65" />
              <stop offset="85%" stopColor="#28537A" stopOpacity="0" />
            </radialGradient>

            {/* 3D Chevron Arrow Top Satin Face */}
            <linearGradient id="chevron-top-facet" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="25%" stopColor="#FEDAC9" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#E99978" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#C97352" stopOpacity="0.55" />
            </linearGradient>

            {/* 3D Chevron Extruded Side Wall */}
            <linearGradient id="chevron-wall-facet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#732408" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#A23B15" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D96638" stopOpacity="0.4" />
            </linearGradient>

            {/* Inner Nested Chevron Face */}
            <linearGradient id="inner-chevron-facet" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF8F4" stopOpacity="0.98" />
              <stop offset="35%" stopColor="#F8BE9F" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D2744E" stopOpacity="0.45" />
            </linearGradient>

            {/* Native SVG Filter for Tactile Sand / Film Stipple Noise */}
            <filter id="sand-grain-filter" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="4" result="noise" />
              <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.82 0" result="denseNoise" />
              <feComposite in="denseNoise" in2="SourceGraphic" operator="in" />
            </filter>
          </defs>

          {/* 1. Base Gradient Atmosphere */}
          <rect width="540" height="430" fill="url(#bg-atmosphere-gradient)" />

          {/* 2. Top-Right Sun Glow */}
          <rect width="540" height="430" fill="url(#top-right-sunburst)" />

          {/* 3. Bottom-Right Sand Ambient Light */}
          <rect width="540" height="430" fill="url(#sand-reflection-glow)" />

          {/* 4. 3D Architectural Arrow Chevron Structure pointing down-right */}
          <g transform="translate(190, -30) rotate(-14 200 200)">
            {/* Soft Depth Ambient Shadow */}
            <path
              d="M 370 20 L 485 135 L 265 355 L 175 265 L 295 145 L 235 85 Z"
              fill="#380E02"
              fillOpacity="0.38"
            />

            {/* 3D Extruded Lower/Side Wall */}
            <path
              d="M 445 95 L 485 135 L 265 355 L 225 315 Z"
              fill="url(#chevron-wall-facet)"
            />

            {/* Main Outer Arrow Top Face */}
            <path
              d="M 345 -10 L 455 100 L 235 320 L 125 210 L 215 120 L 255 160 L 375 40 Z"
              fill="url(#chevron-top-facet)"
            />

            {/* Specular White Rim Highlight along Outer Edge */}
            <path
              d="M 345 -10 L 455 100 L 235 320"
              stroke="#FFFFFF"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeOpacity="0.98"
            />

            {/* Specular Edge along Bottom Bevel */}
            <path
              d="M 125 210 L 235 320"
              stroke="#FFEBE2"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeOpacity="0.88"
            />

            {/* Secondary Inner Nested Chevron */}
            <path
              d="M 405 -45 L 505 55 L 345 215 L 245 115 L 325 35 L 355 65 Z"
              fill="url(#inner-chevron-facet)"
              opacity="0.92"
            />

            {/* Specular Rim on Inner Chevron */}
            <path
              d="M 405 -45 L 505 55 L 345 215"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeOpacity="0.88"
            />

            {/* Ambient Diagonal Light Sweep */}
            <path
              d="M 455 100 L 235 320 L 80 470 L 520 470 Z"
              fill="#F9BD8A"
              fillOpacity="0.18"
            />
          </g>

          {/* Direct SVG Noise Layer */}
          <rect
            width="540"
            height="430"
            filter="url(#sand-grain-filter)"
            opacity="0.45"
            style={{ mixBlendMode: 'overlay' }}
          />
        </svg>
      </div>

      {/* Layer 1: Tactile Fine Sand Noise Texture */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] opacity-55 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='sandNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23sandNoise)' opacity='0.9'/%3E%3C/svg%3E")`,
          backgroundSize: '130px 130px',
        }}
      />
      {/* Layer 2: Soft Film Grain Depth */}
      <div
        className="absolute inset-0 pointer-events-none z-[2] opacity-35 mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grainDepth'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.4' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grainDepth)' opacity='0.95'/%3E%3C/svg%3E")`,
          backgroundSize: '95px 95px',
        }}
      />

      {/* Content Layer (z-10) */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-start overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={directionRef.current}>
          <motion.div
            key={activeSegment}
            custom={directionRef.current}
            variants={{
              enter: (dir: number) => ({
                x: dir >= 0 ? 28 : -28,
                opacity: 0,
              }),
              center: {
                x: 0,
                opacity: 1,
              },
              exit: (dir: number) => ({
                x: dir >= 0 ? -28 : 28,
                opacity: 0,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col items-start gap-2.5"
          >
            <div className="mt-1">
              <span
                className="dashboard-insight-value beacon-type-hero-metric font-[550] text-white drop-shadow-sm"
              >
                {currentInsight.percentage}
              </span>
            </div>

            <div className="space-y-1.5 max-w-[320px] text-left mt-1.5">
              <h3 className="beacon-type-feature-headline text-white tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                {currentInsight.headline}
              </h3>
              <p className="beacon-type-compact-control text-white/85 leading-[1.42] tracking-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]">
                {currentInsight.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Segmented Progress Pagination */}
      <div className="relative z-10 w-full pt-4 flex items-center gap-2">
        {insights.map((_, idx) => {
          const isActive = idx === activeSegment;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => goToSegment(idx)}
              aria-label={`View insight ${idx + 1}`}
              className={`h-[3.5px] rounded-full transition-all duration-300 cursor-pointer flex-1 ${
                isActive
                  ? 'bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.65)]'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
