import { type Snippet } from 'svelte';
type $$ComponentProps = {
    product?: string;
    items: {
        href: string;
        label: string;
        exact?: boolean;
    }[];
    pathname: string;
    menuLabel?: string;
    homeHref?: string;
    actions?: Snippet;
    mobileActions?: Snippet;
};
declare const TopNav: import("svelte").Component<$$ComponentProps, {}, "">;
type TopNav = ReturnType<typeof TopNav>;
export default TopNav;
