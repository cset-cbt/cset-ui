import type { Snippet } from 'svelte';
type Color = 'neutral' | 'accent' | 'emerald' | 'amber' | 'rose' | 'sky' | 'purple';
type $$ComponentProps = {
    variant?: 'solid' | 'outline' | 'soft' | 'schematic' | 'pill';
    color?: Color;
    size?: 'sm' | 'md';
    hasDot?: boolean;
    ping?: boolean;
    class?: string;
    children?: Snippet;
};
declare const Badge: import("svelte").Component<$$ComponentProps, {}, "">;
type Badge = ReturnType<typeof Badge>;
export default Badge;
