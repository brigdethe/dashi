import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronRight,
  ContactRound,
  CalendarDays,
  FileText,
  UserPlus,
  Mail,
  User,
  Clock,
  Wallet,
  ClipboardCheck,
  Briefcase,
  Heart,
  LogOut,
  GitBranch,
  GraduationCap,
  Laptop,
  HelpCircle,
  Target,
  Building2,
  Users,
  Search,
  Sparkles,
  ShieldCheck,
  BarChart3,
  Headphones,
  PenLine,
  type LucideIcon,
} from 'lucide-react';
import {
  getSidePanelItemsForTab,
  type SidePanelIcon,
  type SidePanelItem,
} from '../../data/sidePanelCatalog';
import { SignaturePill } from '../common/SignaturePill';

export interface SidePanelProps {
  title?: string;
  onModuleSelect?: (item: SidePanelItem) => void;
  selectedItemId?: string | null;
}

const ITEM_ICONS: Record<SidePanelIcon, LucideIcon> = {
  contact: ContactRound,
  calendar: CalendarDays,
  'file-text': FileText,
  'user-plus': UserPlus,
  mail: Mail,
  user: User,
  clock: Clock,
  wallet: Wallet,
  clipboard: ClipboardCheck,
  briefcase: Briefcase,
  heart: Heart,
  'log-out': LogOut,
  'git-branch': GitBranch,
  graduation: GraduationCap,
  laptop: Laptop,
  help: HelpCircle,
  target: Target,
  building: Building2,
  users: Users,
  search: Search,
  sparkles: Sparkles,
  shield: ShieldCheck,
  'bar-chart': BarChart3,
  headphones: Headphones,
  pen: PenLine,
};

interface ItemButtonProps {
  item: SidePanelItem;
  nested?: boolean;
  onSelect?: (id: string) => void;
  selected?: boolean;
}

const ItemButton: React.FC<ItemButtonProps> = ({
  item,
  nested = false,
  onSelect,
  selected = false,
}) => {
  const Icon = item.icon ? ITEM_ICONS[item.icon] : null;
  const title = item.label;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(item.id)}
      className={`beacon-type-primary-content beacon-text-body relative z-[1] flex min-w-0 w-full cursor-pointer items-center gap-2.5 rounded-[14px] text-left tracking-[-0.01em] transition-colors duration-200 hover:bg-[var(--brand)]/10 hover:font-[550] hover:text-[#111111] active:bg-[var(--brand)]/15 dark:hover:bg-[var(--brand)]/20 dark:hover:text-[#F3F4F6] ${
        nested ? 'px-3 py-2' : 'px-3 py-2.5'
      } ${selected ? '!bg-transparent !font-[550] !text-white hover:!bg-transparent hover:!text-white active:!bg-transparent dark:!bg-transparent dark:!text-white dark:hover:!bg-transparent' : ''}`}
    >
      {selected ? (
        <SignaturePill
          layoutId="side-panel-module-pill"
          className="!rounded-[14px]"
        />
      ) : null}
      {Icon ? (
        <Icon
          className="h-[17px] w-[17px] shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
      ) : null}
      <span className="min-w-0 flex-1 overflow-hidden">
        <span className="block min-w-0 leading-snug">{title}</span>
        {!nested && item.note ? (
          <span
            className={`beacon-type-metadata beacon-text-secondary mt-0.5 block leading-snug ${
              selected ? '!text-white/80' : 'text-[#888888]'
            }`}
          >
            {item.note}
          </span>
        ) : null}
      </span>
      <ChevronRight
        className="h-[17px] w-[17px] shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
};

interface AccordionGroupProps {
  item: SidePanelItem;
  open: boolean;
  onToggle: () => void;
  onSelect?: (item: SidePanelItem) => void;
  selectedItemId?: string | null;
}

const AccordionGroup: React.FC<AccordionGroupProps> = ({
  item,
  open,
  onToggle,
  onSelect,
  selectedItemId,
}) => {
  const children = item.children ?? [];

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-2 rounded-[14px] px-3 py-1.5 text-left transition-colors duration-150 cursor-pointer hover:bg-black/[0.03] dark:hover:bg-white/[0.05]"
      >
        <span className="beacon-type-section-heading beacon-text-primary min-w-0 flex-1 leading-snug tracking-[-0.02em]">
          {item.label}
        </span>
        <ChevronRight
          className={`h-[17px] w-[17px] shrink-0 text-[#111111] transition-transform duration-200 dark:text-[#F3F4F6] ${
            open ? 'rotate-90' : ''
          }`}
          strokeWidth={2.25}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key={`${item.id}-panel`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-0.5 pb-0.5 pl-1 pt-1">
              {children.map((child) => (
                <ItemButton
                  key={child.id}
                  item={child}
                  nested
                  selected={selectedItemId === child.id}
                  onSelect={() => onSelect?.(child)}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

const OPEN_GROUPS_KEY = 'hotel-sidepanel-open-groups';

/** Unset groups are collapsed; only these open by default. */
const DEFAULT_OPEN_GROUP_IDS = new Set(['group-stays', 'group-operations']);

function readOpenGroups(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(OPEN_GROUPS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeOpenGroups(map: Record<string, boolean>) {
  try {
    localStorage.setItem(OPEN_GROUPS_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

function resolveGroupOpen(map: Record<string, boolean>, id: string) {
  if (Object.prototype.hasOwnProperty.call(map, id)) return map[id];
  return DEFAULT_OPEN_GROUP_IDS.has(id);
}

/** Right-rail panel — catalog: sidetab. Title follows the sidebar; nested groups accordion under All. */
export const SidePanel: React.FC<SidePanelProps> = ({
  title = 'Title',
  onModuleSelect,
  selectedItemId = null,
}) => {
  const items = getSidePanelItemsForTab(title);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(readOpenGroups);

  const selectModule = (item: SidePanelItem) => {
    onModuleSelect?.(item);
  };

  const isGroupOpen = (id: string) => resolveGroupOpen(openGroups, id);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => {
      const next = { ...prev, [id]: !resolveGroupOpen(prev, id) };
      writeOpenGroups(next);
      return next;
    });
  };

  return (
    <aside
      className="beacon-primary-card flex min-h-0 w-full min-w-0 flex-1 flex-col overflow-hidden"
      id="card-side-panel"
      aria-label={`${title} panel`}
    >
      {items.length > 0 ? (
        <nav
          className="thin-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto"
          aria-label={`${title} modules`}
        >
          {items.map((item) =>
            item.children?.length ? (
              <AccordionGroup
                key={item.id}
                item={item}
                open={isGroupOpen(item.id)}
                onToggle={() => toggleGroup(item.id)}
                onSelect={selectModule}
                selectedItemId={selectedItemId}
              />
            ) : (
              <ItemButton
                key={item.id}
                item={item}
                selected={selectedItemId === item.id}
                onSelect={() => selectModule(item)}
              />
            ),
          )}
        </nav>
      ) : (
        <p className="beacon-type-navigation beacon-text-secondary leading-snug">
          Nothing to show for this tab yet.
        </p>
      )}
    </aside>
  );
};
