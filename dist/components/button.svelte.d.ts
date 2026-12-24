import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
type Props = {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    /** Disables the button, shows a spinner and marks it busy until the action finishes. */
    loading?: boolean;
    class?: string;
    children?: Snippet;
} & Omit<HTMLButtonAttributes, 'class'> & Omit<HTMLAnchorAttributes, 'class' | 'type'>;
declare const Button: import("svelte").Component<Props, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
