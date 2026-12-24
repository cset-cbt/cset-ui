import type { Snippet } from 'svelte';
import { type NavGroup } from './nav-types';
type $$ComponentProps = {
    product: string;
    groups: NavGroup[];
    pathname: string;
    user?: {
        name: string;
        detail?: string;
        avatarUrl?: string | null;
        href?: string;
    };
    labels: {
        search: string;
        menu: string;
        logout: string;
        empty: string;
        skip: string;
    };
    logoutAction?: string;
    /** Called by the command palette so the app can use its router. */
    onNavigate: (href: string) => void;
    actions?: Snippet;
    children: Snippet;
};
declare const AppShell: import("svelte").Component<$$ComponentProps, {}, "">;
type AppShell = ReturnType<typeof AppShell>;
export default AppShell;
