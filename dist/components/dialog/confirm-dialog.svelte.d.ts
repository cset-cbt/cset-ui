import type { Snippet } from 'svelte';
type $$ComponentProps = {
    open?: boolean;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary';
    size?: 'sm' | 'md' | 'lg';
    onConfirm?: () => void;
    onCancel?: () => void;
    children?: Snippet;
};
declare const ConfirmDialog: import("svelte").Component<$$ComponentProps, {}, "open">;
type ConfirmDialog = ReturnType<typeof ConfirmDialog>;
export default ConfirmDialog;
