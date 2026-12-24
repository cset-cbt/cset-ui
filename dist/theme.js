const STORAGE_KEY = 'cset-theme';
/** Stored choice, otherwise light: the club default regardless of the OS setting. */
export function readTheme() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'light' || stored === 'dark')
            return stored;
    }
    catch {
        // localStorage unavailable (e.g. Safari private mode): fall through.
    }
    return 'light';
}
export function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    }
    catch {
        // Ignore write failures: the theme still applies for this page view.
    }
}
/** applyTheme with the pixel wipe, falling back to an instant switch. */
export function switchTheme(theme) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        applyTheme(theme);
        return;
    }
    document.documentElement.dataset.themeWipe = '';
    document
        .startViewTransition(() => applyTheme(theme))
        .finished.finally(() => delete document.documentElement.dataset.themeWipe);
}
