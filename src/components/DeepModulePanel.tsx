import React, { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { SidePanelItem } from '../data/sidePanelCatalog';
import { MyDetailsTab } from './deep-modules/check-details/my-details/MyDetailsTab';
import { DocumentsTab } from './deep-modules/check-details/documents/DocumentsTab';
import { CheckDetailsOverview } from './deep-modules/check-details/overview/CheckDetailsOverview';
import { RequestTimeAwayModule } from './deep-modules/request-time-away/RequestTimeAwayModule';
import { ContinueJoiningModule } from './deep-modules/continue-joining/ContinueJoiningModule';
import { RequestLetterModule } from './deep-modules/request-letter/RequestLetterModule';
import { BenefitsModule } from './deep-modules/self-service/benefits/BenefitsModule';
import { ExitModule } from './deep-modules/self-service/exit/ExitModule';
import {
  AssetsAccessModule,
  CareerSuccessionModule,
  CareerOpportunitiesModule,
  CompanyHubModule,
  HelpRequestsModule,
  LearningGrowthModule,
  PerformanceModule,
} from './deep-modules/self-service/SelfServiceModules';
import {
  CoreHrPeopleModule,
  LearningDevelopmentModule,
  OnboardingAdminModule,
  PerformanceManagementModule,
  RecruitmentModule,
} from './deep-modules/people/PeopleModules';
import {
  AnalyticsOperationsModule,
  PayrollOperationsModule,
} from './deep-modules/operations/OperationsModules';
import {
  BookingsToCheckModule,
  DiscountsModule,
  MinibarModule,
  ShiftNotesModule,
} from './deep-modules/hotel/HotelModules';
import './deep-modules/deep-module-primitives.css';
import './deep-modules/request-time-away/request-time-away.css';
import './deep-modules/continue-joining/continue-joining.css';
import './deep-modules/request-letter/request-letter.css';
import './deep-modules/self-service/self-service.css';
import './deep-modules/check-details/overview/overview.css';
import './charts/hotel/hotel-charts.css';
import './deep-modules/check-details/documents/documents.css';
import {
  DEFAULT_RECORD_SECTION,
  getDeepModuleDescription,
  getDeepModuleEmptyMessage,
  RECORD_SECTION_TABS,
} from './deep-modules/deepModuleConfig';
import { TopTab } from './TopTab';

interface DeepModulePanelProps {
  item: SidePanelItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DeepModulePanel: React.FC<DeepModulePanelProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  const panelRef = useRef<HTMLElement>(null);
  const [recordSection, setRecordSection] = useState<string>(DEFAULT_RECORD_SECTION);
  const resizeBoundsRef = useRef({ minimumLeft: 0, maximumLeft: 0 });
  const resizeProgressRef = useRef(0);
  const resizeGestureRef = useRef<{
    pointerId: number;
    startX: number;
    startProgress: number;
  } | null>(null);
  const [isResizing, setIsResizing] = useState(false);
  const isRecordModule = item?.id === 'check-details';
  const isMyDetails =
    isRecordModule && recordSection === 'Details';
  const isDocuments =
    isRecordModule && recordSection === 'Documents';
  const hasColumnSplit = false;

  const applyResizeProgress = (progress: number) => {
    const panel = panelRef.current;
    if (!panel) return;

    const nextProgress = Math.max(0, Math.min(1, progress));
    const { minimumLeft, maximumLeft } = resizeBoundsRef.current;
    panel.style.left = `${minimumLeft - (minimumLeft - maximumLeft) * nextProgress}px`;
    resizeProgressRef.current = nextProgress;
  };

  useLayoutEffect(() => {
    if (!item || !isOpen) return;

    const panel = panelRef.current;
    const root = document.getElementById('zentra-dashboard-root');
    const alerts = document.getElementById('card-agenda');
    const profile = document.getElementById('card-profile-banner');
    const sidePanel = document.getElementById('card-side-panel');
    const workspaceSidebar = document.getElementById('workspace-sidebar');
    if (
      !panel ||
      !root ||
      !alerts ||
      !profile ||
      !sidePanel ||
      !workspaceSidebar
    ) return;

    const supportedLayout = window.matchMedia('(min-width: 768px)');
    const syncBounds = () => {
      if (!supportedLayout.matches) {
        panel.style.removeProperty('left');
        panel.style.removeProperty('right');
        panel.style.removeProperty('width');
        panel.style.removeProperty('bottom');
        return;
      }

      const rootBounds = root.getBoundingClientRect();
      const alertsBounds = alerts.getBoundingClientRect();
      const profileBounds = profile.getBoundingClientRect();
      const sidePanelBounds = sidePanel.getBoundingClientRect();
      const workspaceSidebarBounds = workspaceSidebar.getBoundingClientRect();
      const signatureGap =
        Number.parseFloat(
          getComputedStyle(root).getPropertyValue('--dashboard-layout-gap'),
        ) || 20;
      const minimumLeft = Math.max(0, alertsBounds.left - rootBounds.left);
      const maximumLeft = Math.min(
        minimumLeft,
        Math.max(
          0,
          workspaceSidebarBounds.right - rootBounds.left + signatureGap,
        ),
      );

      resizeBoundsRef.current = { minimumLeft, maximumLeft };
      applyResizeProgress(resizeProgressRef.current);
      panel.style.right = `${Math.max(0, rootBounds.right - profileBounds.right)}px`;
      panel.style.bottom = `${Math.max(0, rootBounds.bottom - sidePanelBounds.bottom)}px`;
      panel.style.width = 'auto';
    };

    const resizeObserver = new ResizeObserver(syncBounds);
    resizeObserver.observe(root);
    resizeObserver.observe(alerts);
    resizeObserver.observe(profile);
    resizeObserver.observe(sidePanel);
    resizeObserver.observe(workspaceSidebar);
    supportedLayout.addEventListener('change', syncBounds);
    window.addEventListener('resize', syncBounds);
    syncBounds();

    return () => {
      resizeObserver.disconnect();
      supportedLayout.removeEventListener('change', syncBounds);
      window.removeEventListener('resize', syncBounds);
    };
  }, [item, isOpen]);

  const handleResizePointerDown = (
    event: React.PointerEvent<HTMLButtonElement>,
  ) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    resizeGestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startProgress: resizeProgressRef.current,
    };
    setIsResizing(true);
  };

  const handleResizePointerMove = (
    event: React.PointerEvent<HTMLButtonElement>,
  ) => {
    const gesture = resizeGestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const resizeRange =
      resizeBoundsRef.current.minimumLeft -
      resizeBoundsRef.current.maximumLeft;
    if (resizeRange <= 0) return;

    const dragDistance = gesture.startX - event.clientX;
    applyResizeProgress(gesture.startProgress + dragDistance / resizeRange);
  };

  const finishResize = (event: React.PointerEvent<HTMLButtonElement>) => {
    const gesture = resizeGestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resizeGestureRef.current = null;
    setIsResizing(false);
  };

  const handleResizeKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    let nextProgress = resizeProgressRef.current;
    if (event.key === 'ArrowLeft') nextProgress += 0.1;
    else if (event.key === 'ArrowRight') nextProgress -= 0.1;
    else if (event.key === 'End') nextProgress = 1;
    else if (event.key === 'Home') nextProgress = 0;
    else return;

    event.preventDefault();
    applyResizeProgress(nextProgress);
  };

  return (
    <AnimatePresence>
      {item && isOpen ? (
        <motion.section
        ref={panelRef}
        key="deep-module-panel"
        className={`deep-module-panel absolute right-0 top-[5.5rem] bottom-0 z-30 min-h-0 ${isResizing ? 'is-resizing' : ''}`}
        initial={{ x: '100%', opacity: 0.7 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.7 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        aria-label={`${item.label} module`}
      >
        <div className="deep-module-surface relative z-10 flex h-full min-h-0 flex-col overflow-hidden rounded-[24px] border border-[var(--brand)]/25 bg-white shadow-[-10px_8px_30px_-10px_rgba(15,23,42,0.22)] dark:border-white/10 dark:bg-[#1C2230]">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={item.id}
              className="flex h-full min-h-0 flex-col"
              initial={{ x: 14, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -10, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E5E7EB] px-5 py-4 dark:border-white/10">
                <div className="min-w-0">
                  <h2 className="signature-card-header font-[550] tracking-[-0.03em] text-[#111111] dark:text-[#F3F4F6]">
                    {item.label}
                  </h2>
                  <p className="mt-0.5 max-w-[560px] text-[13px] font-normal leading-snug text-[#737373] dark:text-[#9CA3AF]">
                    {getDeepModuleDescription(item)}
                  </p>
                </div>
                <button type="button" onClick={onClose} className="rounded-full p-1.5 text-[#666666] transition-colors hover:bg-black/5 hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:bg-white/10 dark:hover:text-white" aria-label="Close module">
                  <ChevronRight className="h-5 w-5" strokeWidth={2} />
                </button>
              </header>
              <div
                className={`deep-module-columns ${hasColumnSplit ? '' : 'deep-module-columns--single'}`}
              >
                <div className={`thin-scrollbar deep-module-column deep-module-column--primary ${isMyDetails || isDocuments ? 'deep-module-column--my-details' : ''}`}>
                  {isRecordModule ? (
                    <>
                      {isMyDetails ? (
                        <MyDetailsTab
                          recordTabs={
                            <TopTab
                              id="deep-module-record-tabs"
                              ariaLabel="Guest record sections"
                              items={[...RECORD_SECTION_TABS]}
                              activeTab={recordSection}
                              onTabChange={setRecordSection}
                              compact
                              pillLayoutId="deep-module-record-pill"
                            />
                          }
                        />
                      ) : isDocuments ? (
                        <DocumentsTab
                          recordTabs={
                            <TopTab
                              id="deep-module-record-tabs"
                              ariaLabel="Guest record sections"
                              items={[...RECORD_SECTION_TABS]}
                              activeTab={recordSection}
                              onTabChange={setRecordSection}
                              compact
                              pillLayoutId="deep-module-record-pill"
                            />
                          }
                        />
                      ) : (
                        <>
                          <div className="sticky top-0 z-20 bg-white px-5 pt-4 dark:bg-[#1C2230]">
                            <TopTab
                              id="deep-module-record-tabs"
                              ariaLabel="Guest record sections"
                              items={[...RECORD_SECTION_TABS]}
                              activeTab={recordSection}
                              onTabChange={setRecordSection}
                              compact
                              pillLayoutId="deep-module-record-pill"
                            />
                          </div>
                          {recordSection === DEFAULT_RECORD_SECTION ? (
                            <CheckDetailsOverview
                              onOpenMyDetails={() => setRecordSection('Details')}
                            />
                          ) : (
                            <DeepModuleEmptyState
                              labelledBy={`nav-item-${recordSection.toLowerCase().replace(/\s+/g, '-')}`}
                              message={getDeepModuleEmptyMessage(item, recordSection)}
                            />
                          )}
                        </>
                      )}
                    </>
                  ) : item.id === 'new-reservation' ? (
                    <RequestTimeAwayModule />
                  ) : item.id === 'check-in' ? (
                    <ContinueJoiningModule />
                  ) : item.id === 'send-message' ? (
                    <RequestLetterModule />
                  ) : item.id === 'bookings-to-check' ? (
                    <BookingsToCheckModule />
                  ) : item.id === 'arrivals' ? (
                    <OnboardingAdminModule />
                  ) : item.id === 'departures' ? (
                    <ExitModule />
                  ) : item.id === 'walk-in' ? (
                    <CareerOpportunitiesModule />
                  ) : item.id === 'reservations' ? (
                    <RecruitmentModule />
                  ) : item.id === 'guests' ? (
                    <CoreHrPeopleModule />
                  ) : item.id === 'rooms' ? (
                    <LearningDevelopmentModule />
                  ) : item.id === 'money-owed' ? (
                    <PerformanceManagementModule />
                  ) : item.id === 'room-requests' ? (
                    <HelpRequestsModule />
                  ) : item.id === 'room-cleaning' ? (
                    <LearningGrowthModule />
                  ) : item.id === 'minibar' ? (
                    <MinibarModule />
                  ) : item.id === 'tasks' ? (
                    <PerformanceModule />
                  ) : item.id === 'maintenance' ? (
                    <AssetsAccessModule />
                  ) : item.id === 'lost-found' ? (
                    <CareerSuccessionModule />
                  ) : item.id === 'shift-notes' ? (
                    <ShiftNotesModule />
                  ) : item.id === 'reports' ? (
                    <AnalyticsOperationsModule />
                  ) : item.id === 'payroll' ? (
                    <PayrollOperationsModule />
                  ) : item.id === 'inventory' ? (
                    <BenefitsModule />
                  ) : item.id === 'discounts' ? (
                    <DiscountsModule />
                  ) : item.id === 'settings' ? (
                    <CompanyHubModule />
                  ) : (
                    <DeepModuleEmptyState
                      message={getDeepModuleEmptyMessage(item)}
                    />
                  )}
                </div>
                {hasColumnSplit ? (
                  <div className="deep-module-column deep-module-column--secondary" />
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <button
          type="button"
          className="deep-module-resize absolute -left-1 top-0 z-20 h-full w-2 touch-none cursor-ew-resize bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={finishResize}
          onPointerCancel={finishResize}
          onKeyDown={handleResizeKeyDown}
          aria-label="Resize module width"
        />
        </motion.section>
      ) : null}
    </AnimatePresence>
  );
};

function DeepModuleEmptyState({
  labelledBy,
  message,
}: {
  labelledBy?: string;
  message: string | null;
}) {
  if (!message) return null;

  return (
    <div
      aria-labelledby={labelledBy}
      className="flex min-h-48 items-center justify-center px-5 py-10"
      role="region"
    >
      <p className="max-w-sm text-center text-[13px] leading-relaxed text-[#737373] dark:text-[#9CA3AF]">
        {message}
      </p>
    </div>
  );
}

interface DeepModuleReopenButtonProps {
  item: SidePanelItem | null;
  isOpen: boolean;
  onOpen: () => void;
}

export const DeepModuleReopenButton: React.FC<DeepModuleReopenButtonProps> = ({
  item,
  isOpen,
  onOpen,
}) => (
  <AnimatePresence>
    {item && !isOpen ? (
      <motion.button
        key={`${item.id}-reopen`}
        type="button"
        onClick={onOpen}
        className="deep-module-reopen group absolute z-30 flex h-8 w-12 -translate-y-1/2 items-center justify-start rounded-full border border-[var(--brand)]/25 bg-white pl-0.5 text-[#111111] shadow-[-4px_4px_14px_-6px_rgba(15,23,42,0.3)] transition-[box-shadow,transform] duration-200 hover:-translate-y-[calc(50%+1px)] hover:shadow-[-4px_5px_16px_-5px_rgba(15,23,42,0.38)] dark:border-white/10 dark:bg-[#1C2230] dark:text-white"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        aria-label={`Reopen ${item.label} module`}
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <Plus className="absolute h-5 w-5 transition-[opacity,transform] duration-200 ease-out group-hover:rotate-45 group-hover:opacity-0" strokeWidth={2.25} />
          <ChevronLeft className="absolute h-5 w-5 scale-75 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:scale-100 group-hover:opacity-100" strokeWidth={2.25} />
        </span>
      </motion.button>
    ) : null}
  </AnimatePresence>
);
