export type SkillsView = 'chart' | 'line';

export const SKILLS_VIEWS: { id: SkillsView; label: string }[] = [
  { id: 'chart', label: 'Chart' },
  { id: 'line', label: 'Line' },
];

export const DEFAULT_SKILLS_VIEW: SkillsView = 'line';
