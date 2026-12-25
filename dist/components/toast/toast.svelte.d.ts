import { type ToastItem } from './toast-store';
type $$ComponentProps = {
    toast: ToastItem;
    closeLabel?: string;
    paused?: boolean;
    /** Direction a swipe dismisses in: 1 right, -1 left, 0 either. */
    swipe?: 1 | -1 | 0;
    /** Fixed height while the toast waits behind the front one. */
    clamp?: number | null;
    behind?: boolean;
    height?: number;
};
declare const Toast: import("svelte").Component<$$ComponentProps, {}, "height">;
type Toast = ReturnType<typeof Toast>;
export default Toast;
