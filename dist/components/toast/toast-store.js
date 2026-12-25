import { writable } from 'svelte/store';
export const toasts = writable([]);
const KEPT = 5;
// A loading toast stays until it is updated or dismissed.
function durationFor(type, duration) {
    if (type === 'loading')
        return 0;
    return duration ?? (type === 'error' ? 6000 : 4000);
}
function addToast(type, title, opts = {}) {
    const id = `toast_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const item = {
        id,
        type,
        title,
        description: opts.description,
        action: opts.action,
        duration: durationFor(type, opts.duration),
        createdAt: Date.now(),
        revision: 0
    };
    toasts.update((current) => [item, ...current.slice(0, KEPT - 1)]);
    return id;
}
export function dismissToast(id) {
    toasts.update((current) => current.filter((item) => item.id !== id));
}
function updateToast(id, type, title, opts = {}) {
    toasts.update((current) => current.map((item) => item.id === id
        ? {
            ...item,
            type,
            title,
            description: opts.description,
            action: opts.action,
            duration: durationFor(type, opts.duration),
            revision: (item.revision ?? 0) + 1
        }
        : item));
}
export const toast = {
    success(title, opts) {
        return addToast('success', title, opts);
    },
    error(title, opts) {
        return addToast('error', title, opts);
    },
    warning(title, opts) {
        return addToast('warning', title, opts);
    },
    info(title, opts) {
        return addToast('info', title, opts);
    },
    loading(title, opts) {
        return addToast('loading', title, opts);
    },
    update: updateToast,
    /** One toast that follows a piece of work from loading to success or failure. */
    async promise(work, messages) {
        const id = addToast('loading', messages.loading);
        try {
            const value = await work;
            updateToast(id, 'success', typeof messages.success === 'function' ? messages.success(value) : messages.success);
            return value;
        }
        catch (reason) {
            updateToast(id, 'error', typeof messages.error === 'function' ? messages.error(reason) : messages.error);
            throw reason;
        }
    },
    dismiss: dismissToast,
    clear() {
        toasts.set([]);
    }
};
