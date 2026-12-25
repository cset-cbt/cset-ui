export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'loading';
export interface ToastAction {
    label: string;
    onClick: () => void;
}
export interface ToastItem {
    id: string;
    type: ToastType;
    title: string;
    description?: string;
    action?: ToastAction;
    duration?: number;
    createdAt: number;
    /** Bumped when a toast changes in place, so its countdown and icon start again. */
    revision?: number;
}
export interface ToastOptions {
    description?: string;
    action?: ToastAction;
    duration?: number;
}
export interface ToastPromiseMessages<T> {
    loading: string;
    success: string | ((value: T) => string);
    error: string | ((reason: unknown) => string);
}
export declare const toasts: import("svelte/store").Writable<ToastItem[]>;
export declare function dismissToast(id: string): void;
declare function updateToast(id: string, type: ToastType, title: string, opts?: ToastOptions): void;
export declare const toast: {
    success(title: string, opts?: ToastOptions): string;
    error(title: string, opts?: ToastOptions): string;
    warning(title: string, opts?: ToastOptions): string;
    info(title: string, opts?: ToastOptions): string;
    loading(title: string, opts?: ToastOptions): string;
    update: typeof updateToast;
    /** One toast that follows a piece of work from loading to success or failure. */
    promise<T>(work: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T>;
    dismiss: typeof dismissToast;
    clear(): void;
};
export {};
