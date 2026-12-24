export type Theme = 'light' | 'dark';
/** Stored choice, otherwise light: the club default regardless of the OS setting. */
export declare function readTheme(): Theme;
export declare function applyTheme(theme: Theme): void;
/** applyTheme with the pixel wipe, falling back to an instant switch. */
export declare function switchTheme(theme: Theme): void;
