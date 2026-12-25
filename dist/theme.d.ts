export type Theme = 'light' | 'dark';
/** Stored choice, otherwise the device setting. Apps mirror this in their app.html boot script. */
export declare function readTheme(): Theme;
export declare function applyTheme(theme: Theme): void;
/** applyTheme with the pixel wipe, falling back to an instant switch. */
export declare function switchTheme(theme: Theme): void;
