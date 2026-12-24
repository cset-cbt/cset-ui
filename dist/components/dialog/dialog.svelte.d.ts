import { Dialog } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: string;
    description?: string;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    closeLabel?: string;
    trigger?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
};
declare const Dialog: import("svelte").Component<$$ComponentProps, {}, "open">;
type Dialog = ReturnType<typeof Dialog>;
export default Dialog;
