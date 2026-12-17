import { lucideDynamicIconImports } from "@lucide/icons/dynamic";

interface SidebarOption {
  id: number;
  label: string;
  route: string;
  icon: keyof typeof lucideDynamicIconImports;
  // false = not built yet: shown disabled with "Soon", never selectable (design system: Shell, sidebar).
  available: boolean;
}

export const sidebarOptions = {
  OVERVIEW: {
    id: 1,
    label: 'Overview',
    route: '',
    icon: 'house-heart',
    available: true
  },
  EXPENSES: {
    id: 2,
    label: 'Expenses',
    route: '',
    icon: 'table-properties',
    available: false
  },
  BUDGETS: {
    id: 3,
    label: 'Budgets',
    route: '',
    icon: 'calculator',
    available: false
  },
  CATEGORIES: {
    id: 4,
    label: 'Categories',
    route: '',
    icon: 'tag',
    available: false
  },
  REPORTS: {
    id: 5,
    label: 'Reports',
    route: '',
    icon: 'chart-no-axes-column',
    available: false
  },
  SETTINGS: {
    id: 6,
    label: 'Settings',
    route: '',
    icon: 'settings',
    available: false
  }
} satisfies Record<string,SidebarOption>;

export const sidebarOptionsFormatted = Object.values(sidebarOptions)
