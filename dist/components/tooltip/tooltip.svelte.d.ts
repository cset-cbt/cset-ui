import { Tooltip } from 'bits-ui';
import type { Snippet } from 'svelte';
type $$ComponentProps = {
    content?: string;
    shortcut?: string;
    /** Accessible name of the trigger. Needed when the trigger is an icon only. */
    triggerLabel?: string;
    delayDuration?: number;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    class?: string;
    children?: Snippet;
};
declare const Tooltip: import("svelte").Component<$$ComponentProps, {}, "">;
type Tooltip = ReturnType<typeof Tooltip>;
export default Tooltip;
