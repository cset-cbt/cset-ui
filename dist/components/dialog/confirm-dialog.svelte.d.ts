import type { Snippet } from 'svelte';
import type { SubmitFunction } from '@sveltejs/kit';
type $$ComponentProps = {
    open?: boolean;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary';
    size?: 'sm' | 'md' | 'lg';
    /** Form mode: the confirm button POSTs the form to this action instead of calling `onConfirm`. */
    action?: string;
    /** Hidden fields posted with the form in form mode. */
    fields?: Record<string, string>;
    /** Form mode hook, passed to SvelteKit's `enhance`. Its callback sees the result before the dialog closes. */
    enhance?: SubmitFunction;
    onConfirm?: () => void;
    onCancel?: () => void;
    children?: Snippet;
};
declare const ConfirmDialog: import("svelte").Component<$$ComponentProps, {}, "open">;
type ConfirmDialog = ReturnType<typeof ConfirmDialog>;
export default ConfirmDialog;
