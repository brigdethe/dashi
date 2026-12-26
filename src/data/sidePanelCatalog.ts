/** Hotel module catalog — populate SidePanel by top-tab section. */

export type SidePanelIcon =
  | 'contact'
  | 'calendar'
  | 'file-text'
  | 'user-plus'
  | 'mail'
  | 'user'
  | 'clock'
  | 'wallet'
  | 'clipboard'
  | 'briefcase'
  | 'heart'
  | 'log-out'
  | 'git-branch'
  | 'graduation'
  | 'laptop'
  | 'help'
  | 'target'
  | 'building'
  | 'users'
  | 'search'
  | 'sparkles'
  | 'shield'
  | 'bar-chart'
  | 'headphones'
  | 'pen';

export interface SidePanelItem {
  id: string;
  label: string;
  icon?: SidePanelIcon;
  /** Purpose subtext — shown on dedicated tabs, not under All. */
  note?: string;
  children?: SidePanelItem[];
}

export interface SidePanelSection {
  id: string;
  tab: string;
  items: SidePanelItem[];
}

export const QUICK_ACCESS_ITEMS: SidePanelItem[] = [
  {
    id: 'check-details',
    label: 'Guest record',
    icon: 'contact',
    note: "See a guest's stay, bill, and papers.",
  },
  {
    id: 'new-reservation',
    label: 'New reservation',
    icon: 'calendar',
    note: 'Pick dates and a room type, then book a guest.',
  },
  {
    id: 'check-in',
    label: 'Check in a guest',
    icon: 'user-plus',
    note: 'Finish the steps before handing over the key.',
  },
  {
    id: 'send-message',
    label: 'Send a message',
    icon: 'mail',
    note: 'Send a guest a confirmation, receipt, or reminder.',
  },
];

/** Guests and rooms */
export const STAYS_ITEMS: SidePanelItem[] = [
  {
    id: 'bookings-to-check',
    label: 'Bookings to check',
    icon: 'search',
    note: 'Match online payments before confirming a room.',
  },
  {
    id: 'arrivals',
    label: 'Arrivals',
    icon: 'clipboard',
    note: 'See who is due today and what they still need.',
  },
  {
    id: 'departures',
    label: 'Departures',
    icon: 'log-out',
    note: 'Check rooms, settle bills, and see who is late.',
  },
  {
    id: 'walk-in',
    label: 'Walk-in',
    icon: 'user',
    note: 'Find a room that is free tonight.',
  },
  {
    id: 'reservations',
    label: 'Reservations',
    icon: 'calendar',
    note: 'See every booking and what is confirmed.',
  },
  {
    id: 'guests',
    label: 'Guests',
    icon: 'users',
    note: 'Find a guest and see their current stay.',
  },
  {
    id: 'rooms',
    label: 'Rooms',
    icon: 'building',
    note: 'See which rooms are free, taken, or not ready.',
  },
  {
    id: 'money-owed',
    label: 'Money owed',
    icon: 'wallet',
    note: 'See which stays still have something to pay.',
  },
];

/** Services during a stay */
export const SERVICES_ITEMS: SidePanelItem[] = [
  {
    id: 'room-requests',
    label: 'Room requests',
    icon: 'headphones',
    note: 'See what guests have asked for.',
  },
  {
    id: 'room-cleaning',
    label: 'Room cleaning',
    icon: 'sparkles',
    note: 'Follow the room being cleaned and what is next.',
  },
  {
    id: 'minibar',
    label: 'Minibar',
    icon: 'heart',
    note: 'Charge drinks to a room or take a cash sale.',
  },
  {
    id: 'tasks',
    label: 'Tasks',
    icon: 'target',
    note: 'Give out daily jobs and see what is left.',
  },
  {
    id: 'maintenance',
    label: 'Maintenance',
    icon: 'laptop',
    note: 'Report problems and follow each repair.',
  },
  {
    id: 'lost-found',
    label: 'Lost and found',
    icon: 'help',
    note: 'Log items guests leave behind.',
  },
];

/** Running the hotel */
export const OPERATIONS_ITEMS: SidePanelItem[] = [
  {
    id: 'shift-notes',
    label: 'Shift notes',
    icon: 'pen',
    note: 'Leave notes for the next shift and count the till.',
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'bar-chart',
    note: 'See how full the hotel is and what came in.',
  },
  {
    id: 'payroll',
    label: 'Payroll',
    icon: 'wallet',
    note: 'Prepare staff pay for the month.',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    icon: 'clipboard',
    note: 'Check stock and see what is running low.',
  },
  {
    id: 'discounts',
    label: 'Discounts',
    icon: 'briefcase',
    note: 'Create codes that lower a price.',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: 'shield',
    note: 'Set room types, prices, times, and hotel rules.',
  },
];

export const SIDE_PANEL_CATALOG: SidePanelSection[] = [
  {
    id: 'all',
    tab: 'All',
    items: [
      { id: 'group-quick-access', label: 'Quick Access', children: QUICK_ACCESS_ITEMS },
      { id: 'group-stays', label: 'Stays', children: STAYS_ITEMS },
      { id: 'group-services', label: 'Services', children: SERVICES_ITEMS },
      { id: 'group-operations', label: 'Operations', children: OPERATIONS_ITEMS },
    ],
  },
  { id: 'quick-access', tab: 'Quick Access', items: QUICK_ACCESS_ITEMS },
  { id: 'stays', tab: 'Stays', items: STAYS_ITEMS },
  { id: 'services', tab: 'Services', items: SERVICES_ITEMS },
  { id: 'operations', tab: 'Operations', items: OPERATIONS_ITEMS },
];

export function getSidePanelItemsForTab(tab: string): SidePanelItem[] {
  return SIDE_PANEL_CATALOG.find((s) => s.tab === tab)?.items ?? [];
}

export function firstLeafId(items: SidePanelItem[]): string | null {
  for (const item of items) {
    if (item.children?.length) {
      const nested = firstLeafId(item.children);
      if (nested) return nested;
    } else {
      return item.id;
    }
  }
  return null;
}
