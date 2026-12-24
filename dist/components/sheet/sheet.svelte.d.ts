import type { Snippet } from 'svelte';
type $$ComponentProps = {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: 'right' | 'left' | 'bottom' | 'top';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    title?: string;
    description?: string;
    closeLabel?: string;
    trigger?: Snippet;
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
};
declare const Sheet: import("svelte").Component<$$ComponentProps, {}, "open">;
type Sheet = ReturnType<typeof Sheet>;
export default Sheet;
