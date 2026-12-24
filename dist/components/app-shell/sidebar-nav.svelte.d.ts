import { type NavGroup } from './nav-types';
type $$ComponentProps = {
    groups: NavGroup[];
    pathname: string;
    onNavigate?: () => void;
};
declare const SidebarNav: import("svelte").Component<$$ComponentProps, {}, "">;
type SidebarNav = ReturnType<typeof SidebarNav>;
export default SidebarNav;
