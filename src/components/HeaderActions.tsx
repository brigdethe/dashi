import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Search, Bell, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { FluidPopover } from './common/FluidPopover';
import { useDismissible } from '../hooks/useDismissible';
import { DEFAULT_UPDATES } from './cards/AgendaCard';

const THEME_STORAGE_KEY = 'beaconos-theme';
const ADWOA_AVATAR_URL =
  'https://ik.imagekit.io/dr5fryhth/giant_uXuULn06R?updatedAt=1760845301030';

function readStoredTheme(): boolean {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(dark: boolean) {
  const board = document.querySelector('.dashboard-embed');
  board?.classList.toggle('dark', dark);
  document.documentElement.classList.remove('dark');
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    /* ignore */
  }
}

/** Search / notifications / profile cluster — separate from `TopTab`. */
export const HeaderActions: React.FC = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMac, setIsMac] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof document === 'undefined') return false;
    const dark = readStoredTheme();
    applyTheme(dark);
    return dark;
  });

  const searchRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const closeSearch = useCallback(() => setShowSearch(false), []);
  const closeNotifications = useCallback(() => setShowNotifications(false), []);
  const closeUserMenu = useCallback(() => setShowUserMenu(false), []);

  const openSearch = useCallback(() => {
    setShowSearch(true);
    setShowNotifications(false);
    setShowUserMenu(false);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  }, []);

  useDismissible(searchRef, showSearch, closeSearch);
  useDismissible(notificationsRef, showNotifications, closeNotifications);
  useDismissible(userMenuRef, showUserMenu, closeUserMenu);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform));
  }, []);

  useEffect(() => {
    applyTheme(darkMode);
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k') return;
      if (!(event.ctrlKey || event.metaKey) || event.altKey) return;

      // Ignore when typing in another field (except we still want Ctrl+K globally)
      event.preventDefault();
      if (showSearch) {
        closeSearch();
      } else {
        openSearch();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [showSearch, openSearch, closeSearch]);

  const iconBtnClass =
    'relative flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-[#111111] transition-colors duration-200 hover:bg-black/[0.04] cursor-pointer active:scale-95 dark:text-[#F3F4F6] dark:hover:bg-white/[0.08]';

  return (
    <div className="flex items-center gap-2.5" id="header-actions">
      <div className="relative" ref={searchRef}>
        <button
          type="button"
          onClick={() => {
            setShowSearch((open) => !open);
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
          aria-label="Search"
          aria-keyshortcuts="Control+K Meta+K"
          aria-expanded={showSearch}
          title={`Search (${isMac ? '⌘K' : 'Ctrl+K'})`}
          id="header-search-btn"
          className={iconBtnClass}
        >
          <Search className="h-[18px] w-[18px] shrink-0 stroke-[2.5]" />
        </button>

        <FluidPopover
          open={showSearch}
          presenceKey="header-search"
          className="header-popover absolute right-0 top-12 w-80 sm:w-96 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_16px_40px_-6px_rgba(0,0,0,0.18)] border border-[var(--brand)]/35 p-3 z-50"
        >
          <div className="flex items-center gap-2 border-b border-[var(--brand)]/30 pb-2 px-1">
            <Search className="w-4 h-4 text-[#888888]" />
            <input
              type="text"
              placeholder="Search guests, rooms, bookings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full text-sm bg-transparent outline-none text-[#111111] placeholder:text-[#999999]"
            />
            <button
              onClick={() => setShowSearch(false)}
              className="text-[#888888] hover:text-[#111111]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="mt-2 space-y-1">
            <div className="text-[11px] font-semibold uppercase text-[#888888] px-2 py-1">
              Quick Links
            </div>
            {[
              'Arrivals today (3)',
              'Money owed (GH₵6,525)',
              'Rooms free tonight (2)',
              'Rooms to clean (1)',
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => setShowSearch(false)}
                className="px-2.5 py-1.5 text-xs text-[#333333] hover:bg-[#F3F3F2] rounded-lg cursor-pointer flex items-center justify-between"
              >
                <span>{item}</span>
                <ArrowUpRight className="w-3 h-3 text-[#999999]" />
              </div>
            ))}
          </div>
        </FluidPopover>
      </div>

      <button
        type="button"
        onClick={toggleDarkMode}
        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={darkMode}
        title={darkMode ? 'Light mode' : 'Dark mode'}
        id="header-theme-btn"
        className={iconBtnClass}
      >
        {darkMode ? (
          <Sun className="h-[18px] w-[18px] shrink-0 stroke-[2.5]" />
        ) : (
          <Moon className="h-[18px] w-[18px] shrink-0 stroke-[2.5]" />
        )}
      </button>

      <div className="relative" ref={notificationsRef}>
        <button
          type="button"
          onClick={() => {
            setShowNotifications((open) => !open);
            setShowSearch(false);
            setShowUserMenu(false);
          }}
          aria-label={`Alerts, ${DEFAULT_UPDATES.length}`}
          aria-expanded={showNotifications}
          id="header-notifications-btn"
          className={iconBtnClass}
        >
          <Bell className="h-[18px] w-[18px] stroke-[2.5]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF453A] ring-1.5 ring-white dark:ring-[#141820]" />
        </button>

        <FluidPopover
          open={showNotifications}
          presenceKey="header-notifications"
          className="header-popover absolute right-0 top-12 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_16px_40px_-6px_rgba(0,0,0,0.18)] border border-[var(--brand)]/35 p-3 z-50"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[var(--brand)]/30 px-1">
            <span className="font-semibold text-xs text-[#111111]">
              {DEFAULT_UPDATES.length} alerts
            </span>
            <button
              onClick={() => setShowNotifications(false)}
              className="text-[#888888] hover:text-[#111111]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-2 space-y-1">
            {DEFAULT_UPDATES.map((alert) => (
              <div key={alert.id} className="px-2 py-2 rounded-lg text-xs hover:bg-black/[0.03] cursor-pointer">
                <div className="font-medium text-[#111111]">{alert.title}</div>
                <div className="text-[#555555] mt-0.5 text-[11.5px]">{alert.note}</div>
              </div>
            ))}
          </div>
        </FluidPopover>
      </div>

      <div className="relative" ref={userMenuRef}>
        <button
          type="button"
          onClick={() => {
            setShowUserMenu((open) => !open);
            setShowSearch(false);
            setShowNotifications(false);
          }}
          aria-label="User Profile"
          aria-expanded={showUserMenu}
          id="header-user-avatar-btn"
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-white ring-1 ring-black/10 hover:ring-black/20 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.08)] cursor-pointer"
        >
          <img
            src={ADWOA_AVATAR_URL}
            alt="User Avatar"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </button>

        <FluidPopover
          open={showUserMenu}
          presenceKey="header-user"
          className="header-popover absolute right-0 top-12 w-60 bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_16px_40px_-6px_rgba(0,0,0,0.18)] border border-[var(--brand)]/35 p-3 z-50"
        >
          <div className="flex items-center gap-2.5 pb-2.5 border-b border-[var(--brand)]/30">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-100">
              <img
                src={ADWOA_AVATAR_URL}
                alt="User Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#111111]">Adwoa Owusu</div>
              <div className="text-[11px] text-[#777777]">Owner, Tisha Hotel</div>
            </div>
          </div>
          <div className="mt-2 space-y-0.5 text-xs text-[#333333]">
            <div className="px-2 py-1.5 rounded-lg hover:bg-black/[0.04] cursor-pointer">
              Hotel settings
            </div>
            <div className="px-2 py-1.5 rounded-lg hover:bg-black/[0.04] cursor-pointer">
              Help and support
            </div>
            <div className="px-2 py-1.5 rounded-lg hover:bg-black/[0.04] cursor-pointer text-red-600">
              Sign out
            </div>
          </div>
        </FluidPopover>
      </div>
    </div>
  );
};
