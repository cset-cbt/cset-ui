type Locale = 'vi' | 'en';
type $$ComponentProps = {
    value?: Locale;
    onLocaleChange?: (locale: Locale) => void;
    label?: string;
    class?: string;
};
declare const LocaleToggle: import("svelte").Component<$$ComponentProps, {}, "value">;
type LocaleToggle = ReturnType<typeof LocaleToggle>;
export default LocaleToggle;
