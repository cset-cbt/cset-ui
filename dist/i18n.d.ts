export type UiLocale = 'vi' | 'en';
/** Default labels used when a component is not given its own text. */
export interface UiText {
    close: string;
    closeNotification: string;
    notifications: string;
    theme: string;
    choose: string;
    commandPlaceholder: string;
    noResults: string;
    pagination: string;
    page: string;
    previousPage: string;
    nextPage: string;
    chooseDate: string;
    today: string;
    previousMonth: string;
    nextMonth: string;
    confirmTitle: string;
    confirmDescription: string;
    confirm: string;
    cancel: string;
    slider: string;
    breadcrumb: string;
    online: string;
    busy: string;
    away: string;
    offline: string;
}
/** Current library locale. Components subscribe to it, so changing it re-renders their default labels. */
export declare const uiLocale: {
    subscribe: (this: void, run: import("svelte/store").Subscriber<UiLocale>, invalidate?: () => void) => import("svelte/store").Unsubscriber;
};
/** Sets the language of the library's default labels. Vietnamese is the default. */
export declare function setUiLocale(next: UiLocale): void;
export declare function uiText(current: UiLocale): UiText;
