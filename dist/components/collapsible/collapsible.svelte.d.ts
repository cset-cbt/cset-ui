import type { Snippet } from 'svelte';
type $$ComponentProps = {
    open?: boolean;
    title?: string;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
};
declare const Collapsible: import("svelte").Component<$$ComponentProps, {}, "open">;
type Collapsible = ReturnType<typeof Collapsible>;
export default Collapsible;
