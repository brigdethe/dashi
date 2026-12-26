/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { HeaderActions } from './components/HeaderActions';
import { PageHeading } from './components/PageHeading';
import { DeepModulePanel, DeepModuleReopenButton } from './components/DeepModulePanel';
import type { SidePanelItem } from './data/sidePanelCatalog';
import { Sidebar, type WorkspaceItem } from './components/Sidebar';
import { Banner } from './components/cards/Banner';
import { InsightCard } from './components/cards/InsightCard';
import { AgendaCard } from './components/cards/AgendaCard';
import { ActivityMetricCard } from './components/cards/ActivityMetricCard';
import { SidePanel } from './components/cards/SidePanel';
import { ShellMeshBackground } from './components/shell/ShellMeshBackground';

const WORKSPACE_COPY: Record<WorkspaceItem, string> = {
  Overview: 'Your hotel at a glance across rooms, guests, and money.',
  'Quick Access': 'The jobs you do most often.',
  Stays: 'Guests, rooms, and what is still to pay.',
  Services: 'Cleaning, repairs, and what guests ask for.',
  Operations: 'Shifts, reports, stock, and hotel settings.',
};

const TABLET_SIDEBAR_QUERY = '(min-width: 768px) and (max-width: 1199.98px)';

function shouldStartWithCollapsedSidebar() {
  return typeof window !== 'undefined' && window.matchMedia(TABLET_SIDEBAR_QUERY).matches;
}

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(shouldStartWithCollapsedSidebar);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<SidePanelItem | null>(null);
  const [isDeepModuleOpen, setIsDeepModuleOpen] = useState(false);
  const [activeWorkspaceItem, setActiveWorkspaceItem] = useState<WorkspaceItem>('Overview');
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMobileSidebar = useCallback(() => {
    setMobileSidebarOpen(false);
    window.requestAnimationFrame(() => mobileMenuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const tabletQuery = window.matchMedia('(min-width: 768px)');
    const closeDrawerAtTabletWidth = () => {
      if (tabletQuery.matches) setMobileSidebarOpen(false);
    };

    closeDrawerAtTabletWidth();
    tabletQuery.addEventListener('change', closeDrawerAtTabletWidth);
    window.addEventListener('resize', closeDrawerAtTabletWidth);
    return () => {
      tabletQuery.removeEventListener('change', closeDrawerAtTabletWidth);
      window.removeEventListener('resize', closeDrawerAtTabletWidth);
    };
  }, []);

  useEffect(() => {
    const tabletSidebarQuery = window.matchMedia(TABLET_SIDEBAR_QUERY);
    const desktopSidebarQuery = window.matchMedia('(min-width: 1200px)');

    const collapseAtTabletWidth = (event: MediaQueryListEvent) => {
      if (event.matches) setSidebarCollapsed(true);
    };
    const expandAtDesktopWidth = (event: MediaQueryListEvent) => {
      if (event.matches) setSidebarCollapsed(false);
    };

    tabletSidebarQuery.addEventListener('change', collapseAtTabletWidth);
    desktopSidebarQuery.addEventListener('change', expandAtDesktopWidth);
    return () => {
      tabletSidebarQuery.removeEventListener('change', collapseAtTabletWidth);
      desktopSidebarQuery.removeEventListener('change', expandAtDesktopWidth);
    };
  }, []);

  return (
    <div className="glass-shell gradient-untitled box-border flex h-screen w-full text-[#111111] antialiased">
      <ShellMeshBackground />
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((value) => !value)}
        activeItem={activeWorkspaceItem}
        onNavigate={setActiveWorkspaceItem}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={closeMobileSidebar}
      />

      <button
        type="button"
        className={`mobile-nav-overlay ${mobileSidebarOpen ? 'mobile-nav-overlay--open' : ''}`}
        aria-label="Close navigation"
        tabIndex={mobileSidebarOpen ? 0 : -1}
        onClick={closeMobileSidebar}
      />

      {/* Nested board — sits inside the encompassing glass frame */}
      <div
        className="dashboard-embed"
        aria-hidden={mobileSidebarOpen || undefined}
        inert={mobileSidebarOpen}
      >
        <div
          className="dashboard-root relative flex min-h-0 min-w-0 flex-1 flex-col gap-4 p-3 sm:gap-5 sm:p-4 md:p-5"
          id="zentra-dashboard-root"
        >
          <div className="dashboard-header relative flex w-full shrink-0 items-start justify-between gap-4 px-1">
            <button
              ref={mobileMenuButtonRef}
              type="button"
              className="mobile-nav-trigger"
              aria-label="Open navigation"
              aria-controls="workspace-sidebar"
              aria-expanded={mobileSidebarOpen}
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu aria-hidden="true" />
            </button>
            <PageHeading
              title={activeWorkspaceItem}
              description={WORKSPACE_COPY[activeWorkspaceItem]}
            />
            <HeaderActions />
          </div>

          <div className="dashboard-layout min-h-0 flex-1">
            <div className="dashboard-primary min-h-0 min-w-0 max-w-full self-stretch">
              <SidePanel
                title={activeWorkspaceItem === 'Overview' ? 'All' : activeWorkspaceItem}
                selectedItemId={
                  isDeepModuleOpen ? activeModule?.id ?? null : null
                }
                onModuleSelect={(item) => {
                  setActiveModule(item);
                  setIsDeepModuleOpen(true);
                }}
              />
            </div>

            <main
              className="dashboard-spacer min-h-0 min-w-0"
              id="dashboard-main-grid"
            >
              <AgendaCard />
            </main>

            <div className="dashboard-dot-graph">
              <ActivityMetricCard compact />
              <DeepModuleReopenButton
                item={activeModule}
                isOpen={isDeepModuleOpen}
                onOpen={() => setIsDeepModuleOpen(true)}
              />
            </div>

            <div className="dashboard-card-slot">
              <InsightCard />
            </div>

            <Banner avatar="https://ik.imagekit.io/dr5fryhth/giant_uXuULn06R?updatedAt=1760845301030" />

            <DeepModulePanel
              item={activeModule}
              isOpen={isDeepModuleOpen}
              onClose={() => setIsDeepModuleOpen(false)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
