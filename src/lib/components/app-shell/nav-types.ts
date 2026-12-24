import type { IconName } from '../icon/icons';

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  /** Also highlight for nested routes unless set to true. */
  exact?: boolean;
  badge?: string | number;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export function isActive(item: { href: string; exact?: boolean }, pathname: string): boolean {
  if (item.exact || item.href === '/') return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** The most specific match wins, so /calendar/availability does not also light up /calendar. */
export function activeHref(items: { href: string; exact?: boolean }[], pathname: string): string | undefined {
  return items
    .filter((item) => isActive(item, pathname))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;
}
