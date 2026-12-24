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
export declare function isActive(item: {
    href: string;
    exact?: boolean;
}, pathname: string): boolean;
/** The most specific match wins, so /calendar/availability does not also light up /calendar. */
export declare function activeHref(items: {
    href: string;
    exact?: boolean;
}[], pathname: string): string | undefined;
