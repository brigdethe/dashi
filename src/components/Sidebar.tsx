import React, { useEffect, useRef, useState } from 'react';
import { LayoutGroup } from 'motion/react';
import {
  ChevronLeft,
  LayoutDashboard,
  Zap,
  BedDouble,
  ConciergeBell,
  Building2,
  X,
  type LucideIcon,
} from 'lucide-react';
import beaconLogo from '../assets/beacon-logo.webp';
import { SignaturePill } from './common/SignaturePill';

export type WorkspaceItem =
  | 'Overview'
  | 'Quick Access'
  | 'Stays'
  | 'Services'
  | 'Operations';

interface NavEntry {
  label: WorkspaceItem;
  icon: LucideIcon;
}

const WORKSPACE_NAV: NavEntry[] = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Quick Access', icon: Zap },
  { label: 'Stays', icon: BedDouble },
  { label: 'Services', icon: ConciergeBell },
  { label: 'Operations', icon: Building2 },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeItem?: WorkspaceItem;
  onNavigate?: (item: WorkspaceItem) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggle,
  activeItem = 'Overview',
  onNavigate,
  mobileOpen = false,
  onMobileClose,
}) => {
  const [currentItem, setCurrentItem] = useState(activeItem);
  const sidebarRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCurrentItem(activeItem);
  }, [activeItem]);

  useEffect(() => {
    if (!mobileOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onMobileClose?.();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable: HTMLElement[] = sidebarRef.current
        ? Array.from(
            sidebarRef.current.querySelectorAll<HTMLElement>(
              'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
            ),
          ).filter(
            (element): element is HTMLElement =>
              element instanceof HTMLElement && element.offsetParent !== null,
          )
        : [];

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onMobileClose]);

  const handleNavigate = (item: WorkspaceItem) => {
    setCurrentItem(item);
    onNavigate?.(item);
    if (mobileOpen) onMobileClose?.();
  };

  return (
    <aside
      ref={sidebarRef}
      className={`glass-sidebar ${collapsed ? 'glass-sidebar--small' : ''} ${
        mobileOpen ? 'glass-sidebar--mobile-open' : ''
      }`}
      aria-label="Tisha Hotel sidebar"
      id="workspace-sidebar"
    >
      <div className={`glass-sidebar__inner ${collapsed ? 'glass-sidebar__inner--small' : ''}`}>
        <button
          ref={closeButtonRef}
          type="button"
          className="glass-sidebar__mobile-close"
          aria-label="Close navigation"
          onClick={onMobileClose}
        >
          <X aria-hidden="true" />
        </button>

        <div className={`glass-sidebar__brand ${collapsed ? 'glass-sidebar__brand--small' : ''}`}>
          <img
            src={beaconLogo}
            alt=""
            className="glass-sidebar__logo"
          />
          <div
            className={`glass-sidebar__brand-text ${
              collapsed ? 'glass-sidebar__brand-text--hidden' : ''
            }`}
          >
            <span className="glass-sidebar__product">Tisha Hotel</span>
          </div>
        </div>

        <nav className="glass-sidebar__nav" aria-label="Hotel">
          <div
            className={`glass-sidebar__section-label ${
              collapsed ? 'glass-sidebar__section-label--hidden' : ''
            }`}
          >
            Hotel
          </div>
          <LayoutGroup id="workspace-sidebar-nav">
            <div className="glass-sidebar__menu">
              {WORKSPACE_NAV.map(({ label, icon: Icon }) => {
                const isActive = currentItem === label;
                return (
                  <button
                    key={label}
                    type="button"
                    title={label}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleNavigate(label)}
                    className={`glass-sidebar__item relative z-[1] ${
                      isActive ? 'glass-sidebar__item--active' : ''
                    } ${collapsed ? 'glass-sidebar__item--small' : ''}`}
                  >
                    {isActive ? (
                      <SignaturePill
                        layoutId="sidebar-nav-pill"
                        variant="surface"
                      />
                    ) : null}
                    <Icon
                      className="glass-sidebar__item-icon relative z-[1]"
                      strokeWidth={isActive ? 2.25 : 2}
                      aria-hidden="true"
                    />
                    <span
                      className={`glass-sidebar__item-label relative z-[1] ${
                        collapsed ? 'glass-sidebar__item-label--hidden' : ''
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </nav>
      </div>

      <button
        type="button"
        className="glass-sidebar__toggle"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        aria-expanded={!collapsed}
        onClick={onToggle}
      >
        <ChevronLeft className="glass-sidebar__toggle-icon" aria-hidden="true" />
      </button>
    </aside>
  );
};
