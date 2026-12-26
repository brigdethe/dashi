import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import hotelAtNight from '../../assets/tisha-night.jpg';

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
      {/* The hotel at night. The shade keeps the words easy to read. */}
      <img
        src={hotelAtNight}
        alt=""
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-top"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(100deg,rgb(0_0_0/0.78)_0%,rgb(0_0_0/0.5)_50%,rgb(0_0_0/0)_90%)]"
        aria-hidden="true"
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
                  ? 'bg-white'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
