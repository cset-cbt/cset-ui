import { writable } from 'svelte/store';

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

export const toasts = writable<ToastItem[]>([]);

const KEPT = 5;

// A loading toast stays until it is updated or dismissed.
function durationFor(type: ToastType, duration?: number) {
  if (type === 'loading') return 0;
  return duration ?? (type === 'error' ? 6000 : 4000);
}

function addToast(type: ToastType, title: string, opts: ToastOptions = {}): string {
  const id = `toast_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const item: ToastItem = {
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

export function dismissToast(id: string) {
  toasts.update((current) => current.filter((item) => item.id !== id));
}

function updateToast(id: string, type: ToastType, title: string, opts: ToastOptions = {}) {
  toasts.update((current) =>
    current.map((item) =>
      item.id === id
        ? {
            ...item,
            type,
            title,
            description: opts.description,
            action: opts.action,
            duration: durationFor(type, opts.duration),
            revision: (item.revision ?? 0) + 1
          }
        : item
    )
  );
}

export const toast = {
  success(title: string, opts?: ToastOptions) {
    return addToast('success', title, opts);
  },
  error(title: string, opts?: ToastOptions) {
    return addToast('error', title, opts);
  },
  warning(title: string, opts?: ToastOptions) {
    return addToast('warning', title, opts);
  },
  info(title: string, opts?: ToastOptions) {
    return addToast('info', title, opts);
  },
  loading(title: string, opts?: ToastOptions) {
    return addToast('loading', title, opts);
  },
  update: updateToast,
  /** One toast that follows a piece of work from loading to success or failure. */
  async promise<T>(work: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T> {
    const id = addToast('loading', messages.loading);
    try {
      const value = await work;
      updateToast(id, 'success', typeof messages.success === 'function' ? messages.success(value) : messages.success);
      return value;
    } catch (reason) {
      updateToast(id, 'error', typeof messages.error === 'function' ? messages.error(reason) : messages.error);
      throw reason;
    }
  },
  dismiss: dismissToast,
  clear() {
    toasts.set([]);
  }
};
