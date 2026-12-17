import {
  BarChart3,
  Bell,
  CalendarDays,
  KanbanSquare,
  LayoutDashboard,
  ListChecks,
  Settings,
  StickyNote,
  User,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

/**
 * Single source of truth for primary navigation — consumed by the sidebar
 * (desktop + mobile sheet) and the navbar breadcrumb.
 */
export const navSections: NavSection[] = [
  {
    label: "Main",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Tasks", href: "/tasks", icon: ListChecks },
      { title: "Board", href: "/board", icon: KanbanSquare },
      { title: "Calendar", href: "/calendar", icon: CalendarDays },
      { title: "Notes", href: "/notes", icon: StickyNote },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
      { title: "Notifications", href: "/notifications", icon: Bell },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Profile", href: "/profile", icon: User },
      { title: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

/** Resolve a pathname to its nav item (for breadcrumbs / active states). */
export function findNavItem(href: string): NavItem | undefined {
  for (const section of navSections) {
    const match = section.items.find((item) => item.href === href);
    if (match) return match;
  }
  return undefined;
}
