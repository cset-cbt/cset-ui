import { Popover } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    trigger?: Snippet;
    children?: Snippet;
};
declare const Popover: import("svelte").Component<$$ComponentProps, {}, "open">;
type Popover = ReturnType<typeof Popover>;
export default Popover;
