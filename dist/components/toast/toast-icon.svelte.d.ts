import type { ToastType } from './toast-store';
type $$ComponentProps = {
    type: ToastType;
    duration?: number;
    paused?: boolean;
};
declare const ToastIcon: import("svelte").Component<$$ComponentProps, {}, "">;
type ToastIcon = ReturnType<typeof ToastIcon>;
export default ToastIcon;
