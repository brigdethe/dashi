import { ConciergeBell } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { SkillAssessment, SkillScore } from './types';
import { SignaturePill } from '../../../common/SignaturePill';
import { DeepModuleSection } from '../../DeepModulePrimitives';
import { SkillLineChart } from './SkillLineChart';
import { DEFAULT_SKILLS_VIEW, SKILLS_VIEWS } from './skillsViewConfig';
import type { SkillsView } from './skillsViewConfig';

function SkillBarChart({ skills }: { skills: SkillScore[] }) {
  return (
    <div
      aria-label="How full each room type is, from 0 to 100%"
      className="overview-skill-chart"
      role="img"
    >
      <ul className="overview-skill-chart__rows">
        {skills.map((skill) => (
          <li
            key={skill.name}
            aria-label={`${skill.name}, ${skill.score}% full`}
            className="overview-skill-chart__row"
            tabIndex={0}
          >
            <span className="overview-skill-chart__label">{skill.name}</span>
            <span className="overview-skill-chart__plot" aria-hidden="true">
              <motion.span
                className="overview-skill-chart__bar"
                initial={false}
                animate={{ width: `${skill.score}%` }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
            <span className="overview-skill-chart__score">{skill.score}%</span>
            <span className="overview-skill-chart__value" role="tooltip">
              {skill.name} · {skill.score}% full
            </span>
          </li>
        ))}
      </ul>
      <div className="overview-skill-chart__axis" aria-hidden="true">
        <span />
        <span className="overview-skill-chart__ticks">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </span>
        <span />
      </div>
    </div>
  );
}

export function SkillsSection({
  assessments,
  averageImprovement,
}: {
  assessments: SkillAssessment[];
  averageImprovement: string;
}) {
  const [selectedId, setSelectedId] = useState(assessments[0]?.id ?? '');
  const [view, setView] = useState<SkillsView>(DEFAULT_SKILLS_VIEW);
  const selected = assessments.find((assessment) => assessment.id === selectedId) ?? assessments[0];

  return (
    <DeepModuleSection id="skills" title="How full each room type is" className="overview-card--skills">
      <div className="overview-skills-content">
        <div className="overview-skills-controls">
          {view !== 'line' ? (
            <div
              aria-label="Night"
              className="overview-segmented"
              role="group"
            >
              {assessments.map((assessment) => {
                const isSelected = assessment.id === selected?.id;
                return (
                  <button
                    key={assessment.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(assessment.id)}
                    className="overview-segmented__button"
                  >
                    {isSelected ? (
                      <SignaturePill layoutId="overview-skills-assessment-pill" />
                    ) : null}
                    <span className="relative z-[1]">{assessment.controlLabel}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <div
            aria-label="Chart type"
            className="overview-segmented overview-skills-view-selector"
            role="group"
          >
            {SKILLS_VIEWS.map((option) => {
              const isSelected = view === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setView(option.id)}
                  className="overview-segmented__button"
                >
                  {isSelected ? (
                    <SignaturePill layoutId="overview-skills-view-pill" />
                  ) : null}
                  <span className="relative z-[1]">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {selected ? (
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <p className="beacon-type-metadata text-[#737373] dark:text-[#9CA3AF]">
                {view === 'line' ? 'Next 7 nights' : selected.detail}
              </p>
              <p className="beacon-type-metadata font-medium text-[#16794A] dark:text-[#86EFAC]">
                {averageImprovement}
              </p>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${view}-${selected.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="overview-skills-view mt-3"
              >
                {view === 'line' ? (
                  <SkillLineChart assessments={assessments} />
                ) : (
                  <SkillBarChart skills={selected.skills} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : null}
      </div>
    </DeepModuleSection>
  );
}

export function PerformanceOverviewSection({ emptyState }: { emptyState: string }) {
  return (
    <DeepModuleSection
      id="performance-overview"
      title="Guest requests"
      className="overview-card--performance"
    >
      <div className="overview-performance-empty">
        <ConciergeBell
          className="overview-performance-empty__icon h-[17px] w-[17px]"
          strokeWidth={2}
          aria-hidden="true"
        />
        <p className="overview-performance-empty__message">
          {emptyState}
        </p>
      </div>
    </DeepModuleSection>
  );
}
